import { useAuth } from "react-oidc-context";
import { Link } from "react-router-dom";
import { buildAuth0LogoutUrl } from "../../../../auth/oidcConfig";
import AppButton from "../../ui/AppButton";
import { UserAvatar } from "../../ui/UserAvatar";
import { CiBoxList } from "react-icons/ci";
import { FaPlus } from "react-icons/fa6";
import { IoExit } from "react-icons/io5";

export function AppHeader() {
  const auth = useAuth();
  const userProfile = auth.user?.profile;

  async function handleSignOut() {
    await auth.removeUser();
    window.location.href = buildAuth0LogoutUrl();
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3 md:px-8">
      <nav className="flex gap-4 text-sm font-medium text-slate-700">
        {/* Logotype */}
        <Link
          to={"/"}
          title="Portal de Assistência ao Cliente"
          className="hidden sm:block text-primary font-bold text-2xl"
        >
          P<span className="text-black">AC</span>
        </Link>

        {/* Shortcuts Actions */}
        <Link to="/" className="hover:text-primary flex items-center gap-3">
          <CiBoxList /> Service Requests
        </Link>

        {auth.isAuthenticated && (
          <Link
            to="/requests/new"
            className="hover:text-primary flex items-center gap-3"
          >
            <FaPlus /> New request
          </Link>
        )}
      </nav>

      {/* Logout button and user avatar */}
      {auth.isAuthenticated && (
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <section className="flex items-center gap-1">
            <UserAvatar
              userName={userProfile?.name ?? ""}
              userPicture={userProfile?.picture}
            />
            <section className="md:flex flex-col hidden">
              <span className="font-semibold">{userProfile?.name ?? ""}</span>
              <span className="" title={userProfile?.email}>
                {userProfile?.email ?? ""}
              </span>
            </section>
          </section>

          <AppButton
            onClick={handleSignOut}
            variant={"secondary"}
            className={
              "bg-none bg-transparent h-fit hover:bg-transparent hover:text-primary"
            }
            title="Sign out"
          >
            <IoExit /> <span className="hidden sm:block">Sign out</span>
          </AppButton>
        </div>
      )}
    </header>
  );
}
