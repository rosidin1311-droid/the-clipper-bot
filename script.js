const uploadBtn = document.getElementById("uploadBtn");
      uploadBtn.addEventListener("click", function () {videoInput.click();
});
const videoInput = document.getElementById("videoInput");
const fileName = document.getElementById("fileName");
const processBtn = document.getElementById("processBtn");
const progressBar = document.getElementById("progressBar");
const statusText = document.getElementById("statusText");
const contentType = document.getElementById("contentType");
const resolution = document.getElementById("resolution");
const format = document.getElementById("format");
const downloadButtons = 
document.querySelectorAll(".download-btn");
const totalClips = document.getElementById("totalClips");
const avgScore = document.getElementById("avgScore");
const successRate = document.getElementById("successRate");

downloadButtons.forEach(button => {
  button.addEventListener("click",function () {
    alert(
      "Exporting in " +
      resolution.value +
      " | " +
      format.value
    );
  });
});

let progress = 0;

videoInput.addEventListener("change", function () {
  if (videoInput.files.length > 0) {
    fileName.innerText = videoInput.files[0].name;
  }
});

processBtn.addEventListener("click",  function () {
  if (!videoInput.files[0]) {
    alert("Upload video first!");
    return;
  }
  const selectedType = contentType.value;
  function getAIMessage(type) {
  if (type === "podcast") return "Analyzing debate hooks...";
  if (type === "gaming") return "Detecting epic moments...";
  if (type === "tutorial") return "Finding learning hooks...";
  if (type === "interview") return "Extracting strong quotes...";
  return "Analyzing...";
}
  const stages = [
    { progress: 15, text: 
      getAIMessage(selectedType) }, 
    { progress: 35, text: "Transcribing speech..." },
    { progress: 55, text: "Finding best hooks..." },
    { progress: 80, text: "Rendering viral clips..." },
    { progress: 100, text: "Clip Generated Successfully!" }
  ];

  let index = 0;

  const interval = setInterval(() => {
    progressBar.style.width = stages[index].progress + "%";
    statusText.innerText = stages[index].text;

    index++;

    if (index >= stages.length) {
      clearInterval(interval);
      resultSection.style.display = "block";
      totalClips.innerText = "24";
      avgScore.innerText = "88";
      successRate.innerText = "97%";
    }
  }, 1200);
});