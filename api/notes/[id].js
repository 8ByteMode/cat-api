import supabase from "../../lib/supabase"

export default async function handler(req, res) {
  if (req.method !== "DELETE") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const token = req.headers.authorization?.replace("Bearer ", "")
  if (!token) return res.status(401).json({ error: "Unauthorized" })

  const { data: userData } = await supabase.auth.getUser(token)
  const user = userData.user
  if (!user) return res.status(401).json({ error: "Invalid token" })

  const { id } = req.query

  const { error } = await supabase
    .from("notes")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) return res.status(400).json({ error: error.message })

  res.json({ success: true })
}
