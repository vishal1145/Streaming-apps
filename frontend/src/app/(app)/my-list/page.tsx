import { RequireAccount } from "@/features/auth";
import { MyListScreen } from "@/features/browse";

export default function MyListPage() {
  return (
    <>
      <h1 className="mb-3 text-2xl font-extrabold tracking-tight">My list</h1>
      <RequireAccount>
        <MyListScreen />
      </RequireAccount>
    </>
  );
}
