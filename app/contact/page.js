import { revalidatePath } from "next/cache";
import { supabase } from "../../lib/supabase";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  async function yubor(formData) {
    "use server";
    const ism = formData.get("ism");
    const xabar = formData.get("xabar");

    const { error } = await supabase.from("messages").insert({ ism, xabar });
    if (error) console.error("Yozishda xato:", error.message);

    revalidatePath("/contact");
  }

  async function ochir(formData) {
    "use server";
    const id = Number(formData.get("id"));

    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (error) console.error("O'chirishda xato:", error.message);

    revalidatePath("/contact");
  }

  const { data: xabarlar, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) console.error("O'qishda xato:", error.message);

  return (
    <main className="p-6 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Aloqa</h1>

      <form action={yubor} className="space-y-3">
        <input
          name="ism"
          placeholder="Ismingiz"
          className="border p-2 w-full"
          required
        />
        <textarea
          name="xabar"
          placeholder="Xabar"
          className="border p-2 w-full"
          required
        />
        <button className="px-4 py-2 border rounded">Yuborish</button>
      </form>

      <h2 className="text-xl font-bold mt-8 mb-2">Xabarlar</h2>
      <ul className="space-y-2">
        {(xabarlar ?? []).map((x) => (
          <li
            key={x.id}
            className="border p-2 rounded flex justify-between items-center"
          >
            <span>
              <b>{x.ism}</b>: {x.xabar}
            </span>
            <form action={ochir}>
              <input type="hidden" name="id" value={x.id} />
              <button className="text-red-500 text-sm">O'chirish</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
