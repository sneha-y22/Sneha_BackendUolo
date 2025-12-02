let user = [
  { id: 1, email: "alice@example.com", name: "Alice Johnson", stars: 50 },
  { id: 2, email: "bob@example.com", name: "Bob Smith", stars: 120 },
  { id: 3, email: "sneha@example.com", name: "Sneha Yadav", stars: 100 },
];

exports.getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = useFormState.find((u) => u.id === id);

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
};

exports.awardStars = (req, res) => {
  const id = parseInt(req.params.id);
  const stars_count = req.body;

  const user = users.find((u) => u.id === id);

  if (!user) return res.status(404).json({ message: "User not found" });

  if (stars_count == null || isNaN(stars_count)) {
    return res.status(404).json({ message: "Stars must be a number" });
  }

  if (stars_count < 0 || stars_count > 100) {
    return res.status(404).json({ message: "Stars must be between 0 and 100" });
  }

  user.stars += stars_count;

  res.json({ message: "Stars awarded successfully", user });
};

exports.getAllUsers = (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const sortedUsers = [users].sort((a, b) => b.stars - a.stars);

  const start = (page - 1) * limit;
  const paginatedUsers = sortedUsers.slice(start, start + Number(limit));

  res.json({
    page: Number(page),
    limit: Number(limit),
    total: sortedUsers.length,
    users: paginatedUsers,
  });
};
