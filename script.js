// script.js
// Simulated ChatGPT summary tool

async function getSummary() {
const topic = document.getElementById("topicInput").value;
  const output = document.getElementById("summaryResult");
   const button = document.getElementById("generateBtn");

  if (topic.trim() === "") {
    output.innerText = "Please enter a topic.";
    return;
  }

  button.disabled = true;
  output.innerText = "Generating summary...";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{
          role: "user",
          content: `Summarize the topic: ${topic} in simple words for students.`
        }],
        max_tokens: 100
      }),
    });

 
    const data = await response.json();

    if (data.choices && data.choices.length > 0) {
      output.innerText = data.choices[0].message.content;
    } else {
      output.innerText = "Sorry, could not generate summary.";
    } 
  }
  catch (error) {
    output.innerText = "Error: " + error.message;
  } finally {
    setTimeout(() => {
      button.disabled = false;
    }, 10000); // disable for 10 seconds
  }
}
