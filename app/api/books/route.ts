import { getBooks } from "../../actions/bookActions";

export async function GET() {
  try {
    const books = await getBooks();
    return Response.json(books);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}