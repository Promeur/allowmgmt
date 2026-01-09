import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";
import { useUser } from "@/context/UserContext";



export default function DocsPage() {

  const { user, login, logout } = useUser();

  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-lg text-center justify-center">
          <h1 className={title()}>Pricing</h1>
        </div>

      </section>
      <div className="mt-4">
        {user ? (
          <>
            <p>Logged in as {user.username}</p>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <button onClick={() => login({ id: 1, username: "demo" })}>
            Fake Login
          </button>
        )}
      </div>
    </DefaultLayout>
  );
}
