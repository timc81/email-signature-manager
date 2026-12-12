import { createClient, createServiceClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { createUserWithOrganization, sanitizeRedirectUrl } from '@/lib/auth/create-user-org';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  // BUG-08 fix: Validate redirect URL to prevent open redirects
  const next = sanitizeRedirectUrl(searchParams.get('next'));

  // Get base URL
  const getBaseUrl = () => {
    if (process.env.NEXT_PUBLIC_APP_URL) {
      return process.env.NEXT_PUBLIC_APP_URL;
    }
    if (process.env.VERCEL_URL) {
      return `https://${process.env.VERCEL_URL}`;
    }
    return 'http://localhost:3000';
  };

  const baseUrl = getBaseUrl();

  if (code) {
    const supabase = createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const supabaseAdmin = createServiceClient();
        let role: string | null = null;
        let justCreated = false;

        const { data: userData } = await supabaseAdmin
          .from('users')
          .select('role, organization_id')
          .eq('auth_id', user.id)
          .maybeSingle();

        if (userData) {
          role = userData.role;
        } else {
          // New signup — ALWAYS provision an org/user record here, before any
          // redirect, so the account never lands in the orphaned state (auth
          // user with no users record). This runs regardless of `next`, and we
          // no longer bounce to /setup-profile when a name is missing — that
          // form was the main source of abandoned Google signups.

          // 1) Link to an existing stub record for this email (e.g. a user
          //    already synced from Google Workspace), preserving their role.
          let linked = false;
          if (user.email) {
            const { data: emailMatch } = await supabaseAdmin
              .from('users')
              .select('id, role')
              .eq('email', user.email)
              .is('auth_id', null)
              .maybeSingle();

            if (emailMatch) {
              await supabaseAdmin
                .from('users')
                .update({ auth_id: user.id, updated_at: new Date().toISOString() })
                .eq('id', emailMatch.id);
              role = emailMatch.role;
              linked = true;
            }
          }

          // 2) Otherwise auto-create the organization + owner record. Derive a
          //    name from Google metadata, falling back to the email local-part,
          //    so we can always complete setup without the form.
          if (!linked) {
            const metadata = user.user_metadata || {};
            const emailLocal = (user.email || '').split('@')[0];
            const firstName = metadata.first_name || metadata.given_name || emailLocal || 'User';
            const lastName = metadata.last_name || metadata.family_name || '';
            const organizationName = metadata.organization_name || `${firstName}'s Organization`;

            try {
              const result = await createUserWithOrganization({
                supabaseAdmin,
                authId: user.id,
                email: user.email!,
                firstName,
                lastName,
                organizationName,
              });

              if (!result.success) {
                console.error('Auth callback org creation failed:', result.error);
                return NextResponse.redirect(`${baseUrl}/login?error=setup_failed`);
              }
              role = 'owner';
              justCreated = true;
            } catch (createErr) {
              console.error('Auth callback org creation threw:', createErr);
              return NextResponse.redirect(`${baseUrl}/login?error=setup_failed`);
            }
          }
        }

        // The account now has a users/org record. Honor an explicit `next`,
        // otherwise route by role (new owners get the welcome dashboard).
        if (next !== '/dashboard') {
          return NextResponse.redirect(`${baseUrl}${next}`);
        }
        if (justCreated) {
          return NextResponse.redirect(`${baseUrl}/dashboard?welcome=true`);
        }
        const destination = role === 'member' ? '/my-profile' : '/dashboard';
        return NextResponse.redirect(`${baseUrl}${destination}`);
      }

      // Fallback if we can't load the user
      if (next !== '/dashboard') {
        return NextResponse.redirect(`${baseUrl}${next}`);
      }
      return NextResponse.redirect(`${baseUrl}/dashboard`);
    }
  }

  // Return the user to an error page with instructions
  return NextResponse.redirect(`${baseUrl}/login?error=auth_callback_error`);
}
