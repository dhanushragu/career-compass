const db = require("../config/db");

exports.saveAssessment = (req, res) => {
  const userId = req.user.id;
  const { answers, recommendedCareer } = req.body;

  if (!answers || !recommendedCareer) {
    return res.status(400).json({
      message: "Assessment data is required"
    });
  }

  const sql = `
    INSERT INTO assessment_results
    (user_id, answers, recommended_career)
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [userId, JSON.stringify(answers), recommendedCareer],
    (err, result) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          message: "Failed to save assessment"
        });
      }

      res.status(201).json({
        message: "Assessment saved successfully",
        assessmentId: result.insertId,
        recommendedCareer
      });
    }
  );
};


exports.getLatestAssessment = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT id, answers, recommended_career, created_at
    FROM assessment_results
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 1
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Database error"
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "No assessment found"
      });
    }

    let answers = results[0].answers;

    if (typeof answers === "string") {
      answers = JSON.parse(answers);
    }

    res.json({
      assessment: {
        id: results[0].id,
        answers,
        recommendedCareer: results[0].recommended_career,
        createdAt: results[0].created_at
      }
    });
  });
};