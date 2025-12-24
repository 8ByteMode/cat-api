import supabase from "../../lib/supabase"

export default async function handler(req, res) {
  const token = req.headers.authorization?.replace("Bearer ", "")
  if (!token) return res.status(401).json({ error: "Unauthorized" })

  const { data: userData } = await supabase.auth.getUser(token)
  const user = userData.user
  if (!user) return res.status(401).json({ error: "Invalid token" })

  if (req.method === "GET") {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (error) return res.status(400).json({ error: error.message })
    return res.json(data)
  }

  if (req.method === "POST") {
    const { title, content } = req.body

    const { data, error } = await supabase.from("notes").insert({
      user_id: user.id,
      title,
      content
    })

    if (error) return res.status(400).json({ error: error.message })
    return res.json(data)
  }

  res.status(405).json({ error: "Method not allowed" })
}
