import { redirect } from "next/navigation";
import Style from "./dashboard.module.css";
import { getServerSession } from "next-auth";
export default async function Dashboard() {
  const session = await getServerSession();

    if (!session ) {
        redirect("/notfound")
    }

  return (
    <>
      <main className={Style.bg}>

            {session.user?.image && (
                <img className={Style.imgs} src={session.user?.image} alt="" />
            )
            }   

        <h1>Olá, {session?.user?.name}</h1>
      </main>
    </>
  );
}
