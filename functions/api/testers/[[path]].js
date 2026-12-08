// Retired at the public Google Play launch. Do not collect registration data.
export async function onRequest() {
  return Response.json({error:'registration_closed', downloadUrl:'https://play.google.com/store/apps/details?id=com.ergpath.app'}, {
    status:410,
    headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
  });
}
