import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";

const filePath = path.join(process.cwd(), "data", "messages.json");

async function oqish() {
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data);
}

async function yozish(xabarlar) {
  await fs.writeFile(filePath, JSON.stringify(xabarlar, null, 2));
}

export default async function ContactPage() {
  async function yubor(formData) {
    "use server";
    const ism = formData.get("ism");
    const xabar = formData.get("xabar");

    const xabarlar = await oqish();
    xabarlar.push({ id: Date.now(), ism, xabar });
    await yozish(xabarlar);

    revalidatePath("/contact");
  }

  async function ochir(formData) {
    "use server";
    const id = Number(formData.get("id"));

    const xabarlar = await oqish();
    const yangi = xabarlar.filter((x) => x.id !== id);
    await yozish(yangi);

    revalidatePath("/contact");
  }

  const xabarlar = await oqish();

  // ... return (...) qismi o'zgarishsiz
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
        {[...xabarlar].reverse().map((x) => (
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


