import prisma from "../prisma/prisma.js";

app.post("/tickets", authMiddleware, async (req, res) => {
  const { sub: userId, DCName } = req.user;

  const ticket = await prisma.ticket.create({
    data: {
      userId,
      DCName,
      status: "OPEN",
    },
  });

  res.json(ticket);
});
