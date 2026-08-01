import { Router, type IRouter } from "express";

const router: IRouter = Router();

const FORMSUBMIT_EMAIL = "karthik.oakview@gmail.com";

async function sendViaFormSubmit(
  subject: string,
  fields: Record<string, string | undefined>,
): Promise<"success" | "activation" | "error"> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ _subject: subject, ...fields }),
    });

    let data: { success?: string | boolean } | null = null;
    try {
      data = await res.json() as { success?: string | boolean };
    } catch {
      // Non-JSON response = activation pending
      return "activation";
    }

    if (data?.success === "true" || data?.success === true) {
      return "success";
    }
    return "activation";
  } catch {
    return "error";
  }
}

// POST /api/contact
router.post("/contact", async (req, res) => {
  const { name, email, ftc_team_number, subject, message } = req.body as Record<string, string>;
  const result = await sendViaFormSubmit("First Academy — Contact Form", {
    name,
    email,
    ftc_team_number: ftc_team_number || "(not provided)",
    subject,
    message,
  });

  if (result === "success") {
    res.json({ success: true });
  } else {
    res.status(result === "error" ? 500 : 202).json({ success: false, reason: result });
  }
});

// POST /api/feedback
router.post("/feedback", async (req, res) => {
  const { academy, mission, category, rating, comments } = req.body as Record<string, string>;
  const result = await sendViaFormSubmit("First Academy — Feedback Submission", {
    academy,
    mission: mission || "(not specified)",
    category,
    rating: rating || "Not rated",
    comments,
  });

  if (result === "success") {
    res.json({ success: true });
  } else {
    res.status(result === "error" ? 500 : 202).json({ success: false, reason: result });
  }
});

export default router;
