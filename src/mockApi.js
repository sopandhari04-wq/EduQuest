// src/mockApi.js

export function loginAPI(usn) {
  const pattern = /^[A-Z]{2}[0-9]{4}$/;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pattern.test(usn)) {
        resolve({ usn });
      } else {
        reject("Invalid USN. Example: CS0563");
      }
    }, 300);
  });
}

export function getQuestionsAPI() {
  return Promise.resolve([
    {
      q: "EduQuest ka main objective kya hai?",
      options: ["Entertainment", "Active learning", "Attendance", "Canteen"],
      ans: 1,
    },
    {
      q: "OS ka kaam kya hota hai?",
      options: ["Hardware manage karna", "Game khelna", "Typing", "Internet"],
      ans: 0,
    },
  ]);
}

export function submitScoreAPI(usn, score, total) {
  let level = "Beginner";
  if (score === total) level = "Advanced";
  else if (score >= total / 2) level = "Intermediate";

  return Promise.resolve({ score, total, level });
}
