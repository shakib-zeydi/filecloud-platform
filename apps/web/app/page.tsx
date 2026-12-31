export default async function Page({ searchParams }: { searchParams: Promise<{ auth_error?: string }> }) {
  const { auth_error } = await searchParams
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">FileCloud</h1>
          {auth_error && <p role="alert">{auth_error === "existing_account" ? "این ایمیل قبلاً ثبت شده است. با روش قبلی وارد شوید." : "ورود با گوگل انجام نشد. دوباره تلاش کنید."}</p>}
          <a className="mt-2 inline-block rounded bg-black px-4 py-2 text-white" href={`${apiUrl}/auth/redirect`}>ورود با گوگل</a>
        </div>
      </div>
    </div>
  )
}
