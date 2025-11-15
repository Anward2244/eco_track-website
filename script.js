// //----------------------------------------------------
// // INITIAL STORAGE SETUP
// //----------------------------------------------------
// if (!localStorage.getItem("activities")) {
//     localStorage.setItem("activities", JSON.stringify([]));
// }
// if (!localStorage.getItem("totalPoints")) {
//     localStorage.setItem("totalPoints", "0");
// }
// if (!localStorage.getItem("specialTitle")) {
//     localStorage.setItem("specialTitle", "");
// }


// //----------------------------------------------------
// // FUNCTION: ADD ACTIVITY (ALWAYS 10 POINTS)
// //----------------------------------------------------
// function addEcoActivity(title, category) {

//     let activities = JSON.parse(localStorage.getItem("activities"));
//     let totalPoints = parseInt(localStorage.getItem("totalPoints"));

//     const newActivity = {
//         title: title,
//         category: category,
//         points: 10,
//         date: new Date().toISOString().split("T")[0]
//     };

//     // Save activity
//     activities.push(newActivity);
//     localStorage.setItem("activities", JSON.stringify(activities));

//     // Add 10 points
//     totalPoints += 10;
//     localStorage.setItem("totalPoints", totalPoints);

//     checkRewards(totalPoints);

//     alert("Activity added successfully! +10 points");
//     loadDashboard();
//     loadBadges();
// }



// //----------------------------------------------------
// // FUNCTION: CHECK REWARD (100 POINTS)
// //----------------------------------------------------
// function checkRewards(totalPoints) {

//     if (totalPoints >= 100 && !localStorage.getItem("gotReward")) {
//         localStorage.setItem("specialTitle", "🌟 Eco Champion 🌟");
//         localStorage.setItem("gotReward", "yes");
//         alert("🎉 Congratulations! You earned the title: ECO CHAMPION!");
//     }
// }



// //----------------------------------------------------
// // FUNCTION: LOAD RECENT ACTIVITIES IN DASHBOARD
// //----------------------------------------------------
// function loadRecentActivities() {
//     const listEl = document.querySelector(".activity-list");
//     if (!listEl) return;

//     let activities = JSON.parse(localStorage.getItem("activities"));
//     listEl.innerHTML = "";

//     if (activities.length === 0) {
//         listEl.innerHTML = "<p>No activities yet.</p>";
//         return;
//     }

//     activities.slice(-5).reverse().forEach(a => {
//         let li = document.createElement("li");
//         li.innerHTML = <strong>${a.title}</strong> — ${a.points} pts — ${a.date};
//         listEl.appendChild(li);
//     });
// }



// //----------------------------------------------------
// // FUNCTION: CALCULATE WEEKLY SCORE
// //----------------------------------------------------
// function calcWeeklyScore() {
//     const weeklyEl = document.querySelector("#weeklyScore");
//     if (!weeklyEl) return;

//     let activities = JSON.parse(localStorage.getItem("activities"));
//     let last7 = new Date();
//     last7.setDate(last7.getDate() - 7);

//     let weeklyPoints = activities
//         .filter(a => new Date(a.date) >= last7)
//         .reduce((sum, a) => sum + a.points, 0);

//     weeklyEl.innerHTML = weeklyPoints + " pts";
// }



// //----------------------------------------------------
// // FUNCTION: LOAD TOTAL SCORE
// //----------------------------------------------------
// function loadTotalPoints() {
//     const totalEl = document.querySelector("#totalScore");
//     if (!totalEl) return;

//     let totalPoints = localStorage.getItem("totalPoints");
//     totalEl.innerHTML = totalPoints + " pts";
// }



// //----------------------------------------------------
// // FUNCTION: LOAD BADGES
// //----------------------------------------------------
// function loadBadges() {
//     const badgeList = document.querySelector("#badgeList");
//     if (!badgeList) return;

//     const title = localStorage.getItem("specialTitle");

//     if (!title) {
//         badgeList.innerHTML = "<p>No badges yet! Keep contributing to nature 🌱</p>";
//         return;
//     }

//     badgeList.innerHTML = `
//         <div class="badge-card">
//             🏅 <h3>${title}</h3>
//             <p>Earned for crossing 100 points!</p>
//         </div>
//     `;
// }



// //----------------------------------------------------
// // CONNECTING WITH ADD ACTIVITY FORM
// //----------------------------------------------------
// document.addEventListener("DOMContentLoaded", function () {

//     const form = document.querySelector(".form-box");
//     if (form) {

//         form.addEventListener("submit", function (e) {
//             e.preventDefault();

//             let title = form.querySelector("input[type='text']").value;
//             let category = form.querySelectorAll("input[type='text']")[1].value;

//             if (title.trim() === "") {
//                 alert("Enter activity name!");
//                 return;
//             }

//             addEcoActivity(title, category);
//             form.reset();
//         });
//     }

//     // Load dashboard values
//     loadRecentActivities();
//     loadTotalPoints();
//     calcWeeklyScore();
//     loadBadges();
// });








// //------------------------------------------------------------
// // INITIALIZE STORAGE
// //------------------------------------------------------------
// if (!localStorage.getItem("activities")) {
//     localStorage.setItem("activities", JSON.stringify([]));
// }
// if (!localStorage.getItem("totalPoints")) {
//     localStorage.setItem("totalPoints", "0");
// }
// if (!localStorage.getItem("rewards")) {
//     localStorage.setItem("rewards", JSON.stringify([]));
// }


// //------------------------------------------------------------
// // ADD ECO ACTIVITY (dynamic points)
// //------------------------------------------------------------
// function addEcoActivity(title, category, points) {

//     let activities = JSON.parse(localStorage.getItem("activities"));
//     let totalPoints = parseInt(localStorage.getItem("totalPoints"));

//     const newActivity = {
//         title: title,
//         category: category,
//         points: points,
//         date: new Date().toISOString().split("T")[0]
//     };

//     activities.push(newActivity);
//     localStorage.setItem("activities", JSON.stringify(activities));

//     // Update total points
//     totalPoints += points;
//     localStorage.setItem("totalPoints", totalPoints);

//     checkRewards(totalPoints);
//     updateDashboard();

//     alert(points + " points added!"); // simple information
// }


// //------------------------------------------------------------
// // REWARD SYSTEM — based on milestones
// //------------------------------------------------------------
// function checkRewards(total) {

//     let rewards = JSON.parse(localStorage.getItem("rewards"));
//     let newReward = "";

//     if (total >= 100 && !rewards.includes("Green Starter")) {
//         newReward = "Green Starter";
//     }
//     else if (total >= 500 && !rewards.includes("Eco Warrior")) {
//         newReward = "Eco Warrior";
//     }
//     else if (total >= 1000 && !rewards.includes("Planet Protector")) {
//         newReward = "Planet Protector";
//     }

//     if (newReward !== "") {
//         rewards.push(newReward);
//         localStorage.setItem("rewards", JSON.stringify(rewards));
//         displayRewards();
//     }
// }


// //------------------------------------------------------------
// // DISPLAY REWARDS IN FRONTEND
// //------------------------------------------------------------
// function displayRewards() {
//     const rewardBox = document.getElementById("rewardBox");

//     let rewards = JSON.parse(localStorage.getItem("rewards"));

//     if (rewards.length === 0) {
//         rewardBox.innerHTML = "<p>No rewards yet. Keep earning points! 🌱</p>";
//         return;
//     }

//     let html = "";
//     rewards.forEach(r => {
//         if (r === "Green Starter") {
//             html += `
//                 <div class="reward-earned">
//                     <strong>🎉 Green Starter</strong>
//                     <p>Unlocked at 100 points — You are taking the first step towards sustainability!</p>
//                 </div><br>`;
//         }
//         if (r === "Eco Warrior") {
//             html += `
//                 <div class="reward-earned">
//                     <strong>🔥 Eco Warrior</strong>
//                     <p>Unlocked at 500 points — You are fighting for Mother Earth!</p>
//                 </div><br>`;
//         }
//         if (r === "Planet Protector") {
//             html += `
//                 <div class="reward-earned">
//                     <strong>🌎 Planet Protector</strong>
//                     <p>Unlocked at 1000 points — You are a true guardian of our planet!</p>
//                 </div><br>`;
//         }
//     });

//     rewardBox.innerHTML = html;
// }


// //------------------------------------------------------------
// // LOAD RECENT ACTIVITIES
// //------------------------------------------------------------
// function loadRecentActivities() {
//     const activityList = document.querySelector(".activity-list");
//     if (!activityList) return;

//     let activities = JSON.parse(localStorage.getItem("activities"));
//     activityList.innerHTML = "";

//     if (activities.length === 0) {
//         activityList.innerHTML = "<p>No activities added yet.</p>";
//         return;
//     }

//     activities.slice(-5).reverse().forEach(a => {
//         activityList.innerHTML += `
//             <li>
//                 <strong>${a.title}</strong> — ${a.points} pts (${a.date})
//             </li>
//         `;
//     });
// }


// //------------------------------------------------------------
// // UPDATE DASHBOARD
// //------------------------------------------------------------
// function updateDashboard() {

//     // Total score
//     const totalEl = document.getElementById("totalScore");
//     if (totalEl) {
//         totalEl.innerHTML = localStorage.getItem("totalPoints") + " pts";
//     }

//     // Weekly score
//     const weeklyEl = document.getElementById("weeklyScore");
//     if (weeklyEl) {
//         let activities = JSON.parse(localStorage.getItem("activities"));
//         let lastWeek = new Date();
//         lastWeek.setDate(lastWeek.getDate() - 7);

//         let weekly = activities.filter(a => new Date(a.date) >= lastWeek)
//             .reduce((sum, a) => sum + a.points, 0);

//         weeklyEl.innerHTML = weekly + " pts";
//     }

//     // Load all sections
//     loadRecentActivities();
//     displayRewards();
// }


// //------------------------------------------------------------
// // FORM SUBMISSION — Add Activity
// //------------------------------------------------------------
// document.addEventListener("DOMContentLoaded", () => {

//     const form = document.querySelector(".form-box");
//     if (form) {
//         form.addEventListener("submit", function (e) {
//             e.preventDefault();

//             let title = this.querySelector("input[type='text']").value;
//             let category = this.querySelectorAll("input[type='text']")[1].value;
//             let points = parseInt(this.querySelector("input[type='number']").value);

//             if (!title || !points) {
//                 alert("Please fill all fields");
//                 return;
//             }

//             addEcoActivity(title, category, points);
//             form.reset();
//         });
//     }

//     updateDashboard();
// });





// //------------------------------------------------------------
// // INITIAL STORAGE
// //------------------------------------------------------------
// if (!localStorage.getItem("activities")) localStorage.setItem("activities", JSON.stringify([]));
// if (!localStorage.getItem("totalPoints")) localStorage.setItem("totalPoints", "0");
// if (!localStorage.getItem("rewardMilestones")) localStorage.setItem("rewardMilestones", JSON.stringify([]));


// //------------------------------------------------------------
// // ADD ACTIVITY
// //------------------------------------------------------------
// function addEcoActivity(title, category, points) {

//     let activities = JSON.parse(localStorage.getItem("activities"));
//     let totalPoints = parseInt(localStorage.getItem("totalPoints"));

//     const newActivity = {
//         title: title,
//         category: category,
//         points: points,
//         date: new Date().toISOString().split("T")[0]
//     };

//     activities.push(newActivity);
//     localStorage.setItem("activities", JSON.stringify(activities));

//     // Add points
//     totalPoints += points;
//     localStorage.setItem("totalPoints", totalPoints);

//     checkForMilestone(totalPoints);
//     updateDashboard();

//     alert(points + " Points Added!");
// }


// //------------------------------------------------------------
// // CHECK MILESTONE (100, 200, 300,...)
// //------------------------------------------------------------
// function checkForMilestone(totalPoints) {

//     let milestones = JSON.parse(localStorage.getItem("rewardMilestones"));
//     let milestone = Math.floor(totalPoints / 100) * 100;

//     // Only trigger when milestone reached FOR FIRST TIME
//     if (milestone >= 100 && !milestones.includes(milestone)) {
//         milestones.push(milestone);
//         localStorage.setItem("rewardMilestones", JSON.stringify(milestones));

//         showRewardPopup(milestone);
//         launchConfetti();
//     }
// }


// //------------------------------------------------------------
// // SHOW REWARD POPUP
// //------------------------------------------------------------
// function showRewardPopup(points) {
//     const popup = document.getElementById("rewardPopup");
//     const message = document.getElementById("rewardMessage");
//     const text = document.getElementById("rewardText");

//     message.innerHTML = 🎉 Congratulations!;
//     text.innerHTML =
//         `You have earned <strong>${points} points</strong>!<br><br>
//          You unlocked a reward! 🌟<br><br>
//          Keep doing more eco-friendly activities for the next reward! 🌱`;

//     popup.style.display = "flex";
// }

// function closeRewardPopup() {
//     document.getElementById("rewardPopup").style.display = "none";
// }


// //------------------------------------------------------------
// // CONFETTI EFFECT
// //------------------------------------------------------------
// function launchConfetti() {
//     const canvas = document.getElementById("confettiCanvas");
//     const ctx = canvas.getContext("2d");

//     canvas.width = window.innerWidth;
//     canvas.height = window.innerHeight;

//     let pieces = [];
//     const numPieces = 150;

//     for (let i = 0; i < numPieces; i++) {
//         pieces.push({
//             x: Math.random() * canvas.width,
//             y: Math.random() * canvas.height - canvas.height,
//             size: 8 + Math.random() * 8,
//             color: randomColor(),
//             speed: 2 + Math.random() * 3
//         });
//     }

//     function randomColor() {
//         const colors = ["#ff4d4d", "#ffcc00", "#00cc44", "#3399ff", "#ff66cc"];
//         return colors[Math.floor(Math.random() * colors.length)];
//     }

//     function update() {
//         ctx.clearRect(0, 0, canvas.width, canvas.height);

//         pieces.forEach(p => {
//             p.y += p.speed;
//             if (p.y > canvas.height) p.y = -10;

//             ctx.fillStyle = p.color;
//             ctx.fillRect(p.x, p.y, p.size, p.size);
//         });

//         requestAnimationFrame(update);
//     }

//     update();

//     // Stop after 4 seconds
//     setTimeout(() => {
//         ctx.clearRect(0, 0, canvas.width, canvas.height);
//     }, 4000);
// }


// //------------------------------------------------------------
// // DASHBOARD LOADERS
// //------------------------------------------------------------
// function updateDashboard() {

//     const totalEl = document.getElementById("totalScore");
//     if (totalEl) {
//         totalEl.innerHTML = localStorage.getItem("totalPoints") + " pts";
//     }

//     const weeklyEl = document.getElementById("weeklyScore");
//     if (weeklyEl) {
//         let acts = JSON.parse(localStorage.getItem("activities"));
//         let lastWeek = new Date();
//         lastWeek.setDate(lastWeek.getDate() - 7);

//         let weekly = acts.filter(a => new Date(a.date) >= lastWeek)
//             .reduce((sum, a) => sum + a.points, 0);

//         weeklyEl.innerHTML = weekly + " pts";
//     }

//     loadRecentActivities();
// }


// // Load activities
// function loadRecentActivities() {
//     const list = document.querySelector(".activity-list");
//     if (!list) return;

//     let acts = JSON.parse(localStorage.getItem("activities"));
//     list.innerHTML = "";

//     if (acts.length === 0) {
//         list.innerHTML = "<p>No activities added yet.</p>";
//         return;
//     }

//     acts.slice(-5).reverse().forEach(a => {
//         list.innerHTML += `
//             <li><strong>${a.title}</strong> — ${a.points} pts (${a.date})</li>
//         `;
//     });
// }


// //------------------------------------------------------------
// // FORM SUBMISSION
// //------------------------------------------------------------
// document.addEventListener("DOMContentLoaded", function () {

//     const form = document.querySelector(".form-box");

//     if (form) {
//         form.addEventListener("submit", function (e) {
//             e.preventDefault();

//             let title = form.querySelectorAll("input")[0].value;
//             let category = form.querySelectorAll("input")[1].value;
//             let points = parseInt(form.querySelectorAll("input")[2].value);

//             if (!title || !points) {
//                 alert("Please fill all fields!");
//                 return;
//             }

//             addEcoActivity(title, category, points);
//             form.reset();
//         });
//     }

//     updateDashboard();
// });














// // ===================== STORAGE INIT =====================
// if (!localStorage.getItem("activities")) localStorage.setItem("activities", JSON.stringify([]));
// if (!localStorage.getItem("totalPoints")) localStorage.setItem("totalPoints", "0");
// if (!localStorage.getItem("rewardMilestones")) localStorage.setItem("rewardMilestones", JSON.stringify([]));
// if (!localStorage.getItem("earnedRewards")) localStorage.setItem("earnedRewards", JSON.stringify([]));

// // ===================== HELPER: determine points =====================
// // Assign meaningful random points based on title/category/photo.
// // Returns an integer >=5
// function determinePoints(title, category, hasImage) {
//     const t = (title || "").toLowerCase();
//     const c = (category || "").toLowerCase();

//     // If user provided photo as proof, give small bonus
//     const photoBonus = hasImage ? 5 : 0;

//     // Keyword based heuristics (range)
//     if (t.includes("plant") || t.includes("tree") || t.includes("sapling")) {
//         return Math.floor(50 + Math.random() * 21) + photoBonus; // 50-70
//     }
//     if (t.includes("recycle") || c.includes("recycle") || t.includes("recycling")) {
//         return Math.floor(8 + Math.random() * 13) + photoBonus; // 8-20
//     }
//     if (t.includes("plastic") || t.includes("avoid") || t.includes("avoid plastic") || c.includes("plastic")) {
//         return Math.floor(5 + Math.random() * 11) + photoBonus; // 5-15
//     }
//     if (t.includes("walk") || t.includes("cycle") || t.includes("bike") || c.includes("transport")) {
//         return Math.floor(10 + Math.random() * 21) + photoBonus; // 10-30
//     }
//     if (t.includes("clean") || t.includes("cleanup") || t.includes("clean up") || c.includes("cleanup")) {
//         return Math.floor(20 + Math.random() * 21) + photoBonus; // 20-40
//     }

//     // Fallback: small-to-medium random points
//     return Math.floor(5 + Math.random() * 46) + photoBonus; // 5-50
// }

// // ===================== UI: toast (non-blocking) =====================
// function showToast(msg, duration = 2200) {
//     // reuse single toast element or create
//     let toast = document.getElementById("ecotoast");
//     if (!toast) {
//         toast = document.createElement("div");
//         toast.id = "ecotoast";
//         toast.style.position = "fixed";
//         toast.style.left = "50%";
//         toast.style.transform = "translateX(-50%)";
//         toast.style.bottom = "40px";
//         toast.style.background = "rgba(0,0,0,0.8)";
//         toast.style.color = "white";
//         toast.style.padding = "10px 18px";
//         toast.style.borderRadius = "20px";
//         toast.style.zIndex = "2000";
//         toast.style.fontSize = "15px";
//         toast.style.opacity = "0";
//         toast.style.transition = "opacity 0.3s, bottom 0.3s";
//         document.body.appendChild(toast);
//     }

//     toast.innerText = msg;
//     toast.style.opacity = "1";
//     toast.style.bottom = "60px";

//     setTimeout(() => {
//         toast.style.opacity = "0";
//         toast.style.bottom = "40px";
//     }, duration);
// }

// // ===================== FORM HANDLING =====================
// document.addEventListener("DOMContentLoaded", function () {
//     const form = document.querySelector(".form-box");
//     if (!form) {
//         console.warn("Form (.form-box) not found.");
//         updateDashboard();
//         return;
//     }

//     form.addEventListener("submit", function (e) {
//         e.preventDefault();

//         // Inputs in your HTML: [0] title (text), [1] category (text), [2] file input (#ecoImage), [3] date
//         const inputs = form.querySelectorAll("input");
//         const title = inputs[0] ? inputs[0].value.trim() : "";
//         const category = inputs[1] ? inputs[1].value.trim() : "";
//         const fileInput = document.getElementById("ecoImage");
//         const dateInput = inputs[3] ? inputs[3].value : "";

//         // Validation: require title and date
//         if (!title) {
//             showToast("Please enter the activity title.");
//             return;
//         }
//         if (!dateInput) {
//             showToast("Please select a date for the activity.");
//             return;
//         }

//         // Determine if an image was uploaded
//         const hasImage = fileInput && fileInput.files && fileInput.files.length > 0;

//         // Determine points automatically
//         const pts = determinePoints(title, category, hasImage);

//         // Build activity object
//         const activity = {
//             title: title,
//             category: category,
//             points: pts,
//             date: dateInput,
//             hasImage: hasImage
//         };

//         // Save
//         const activities = JSON.parse(localStorage.getItem("activities") || "[]");
//         activities.push(activity);
//         localStorage.setItem("activities", JSON.stringify(activities));

//         // Update total (store as integer string)
//         let total = parseInt(localStorage.getItem("totalPoints") || "0", 10);
//         total += pts;
//         localStorage.setItem("totalPoints", String(total));

//         // Notify user in-page and update UI
//         showToast(You gained ${pts} points!);
//         checkForMilestone(total);
//         updateDashboard();

//         // reset form (keep file cleared)
//         form.reset();
//     });

//     // initial render
//     updateDashboard();
// });

// // ===================== DASHBOARD & ACTIVITY RENDERING =====================
// function updateDashboard() {
//     // total
//     const totalEl = document.getElementById("totalScore");
//     const total = parseInt(localStorage.getItem("totalPoints") || "0", 10);
//     if (totalEl) totalEl.innerText = total + " pts";

//     // weekly - sum of activities last 7 days (including today)
//     const weeklyEl = document.getElementById("weeklyScore");
//     const activities = JSON.parse(localStorage.getItem("activities") || "[]");
//     const now = new Date();
//     const last7 = new Date();
//     last7.setDate(now.getDate() - 7);

//     const weeklySum = activities
//         .filter(a => {
//             // normalize date strings and handle potential timezone midnights
//             const d = new Date(a.date + "T00:00:00");
//             return d >= last7 && d <= now;
//         })
//         .reduce((s, a) => s + (parseInt(a.points || 0, 10)), 0);

//     if (weeklyEl) weeklyEl.innerText = weeklySum + " pts";

//     // recent activities list
//     const list = document.querySelector(".activity-list");
//     if (list) {
//         list.innerHTML = "";
//         if (activities.length === 0) {
//             list.innerHTML = "<p>No activities yet.</p>";
//         } else {
//             // show last 5
//             const last = activities.slice(-5).reverse();
//             last.forEach(a => {
//                 const li = document.createElement("li");
//                 li.innerHTML = <strong>${escapeHtml(a.title)}</strong> — ${a.points} pts (${a.date})${a.hasImage ? " 📷" : ""};
//                 list.appendChild(li);
//             });
//         }
//     }

//     // update rewards display in rewardBox
//     displayRewards();
// }

// // small escaping helper
// function escapeHtml(str) {
//     return str.replace(/[&<>"']/g, function (m) {
//         return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[m];
//     });
// }

// // ===================== REWARDS / MILESTONES =====================
// // We'll use rewardMilestones to track which multiples of 100 are already triggered
// function checkForMilestone(totalPoints) {
//     const milestones = JSON.parse(localStorage.getItem("rewardMilestones") || "[]");
//     // compute every reached 100 multiple (e.g., total 250 -> milestone = 200)
//     const milestone = Math.floor(totalPoints / 100) * 100;

//     if (milestone >= 100 && !milestones.includes(milestone)) {
//         // add milestone to list
//         milestones.push(milestone);
//         localStorage.setItem("rewardMilestones", JSON.stringify(milestones));

//         // determine reward name for display & for earnedRewards list
//         const rewardName = rewardForMilestone(milestone);
//         const earned = JSON.parse(localStorage.getItem("earnedRewards") || "[]");
//         if (rewardName && !earned.includes(rewardName)) {
//             earned.push(rewardName);
//             localStorage.setItem("earnedRewards", JSON.stringify(earned));
//         }

//         // show popup and confetti
//         showRewardPopup(milestone, rewardName);
//         startConfettiFor10Seconds();
//     }
// }

// function rewardForMilestone(m) {
//     // you can adjust names
//     if (m >= 1000) return "Planet Protector";
//     if (m >= 500) return "Eco Warrior";
//     if (m >= 100) return "Green Starter";
//     return "";
// }

// function displayRewards() {
//     const box = document.getElementById("rewardBox");
//     const earned = JSON.parse(localStorage.getItem("earnedRewards") || "[]");
//     if (!box) return;
//     if (!earned || earned.length === 0) {
//         box.innerHTML = "<p>No rewards yet. Keep earning points! 🌱</p>";
//         return;
//     }

//     let html = "";
//     // show each reward with message
//     earned.forEach(r => {
//         if (r === "Green Starter") {
//             html += <div class="reward-earned"><strong>🎉 Green Starter</strong><p>Unlocked at 100 points — Great start!</p></div><br>;
//         } else if (r === "Eco Warrior") {
//             html += <div class="reward-earned"><strong>🔥 Eco Warrior</strong><p>Unlocked at 500 points — Amazing effort!</p></div><br>;
//         } else if (r === "Planet Protector") {
//             html += <div class="reward-earned"><strong>🌎 Planet Protector</strong><p>Unlocked at 1000 points — You protect the planet!</p></div><br>;
//         } else {
//             html += <div class="reward-earned"><strong>${escapeHtml(r)}</strong></div><br>;
//         }
//     });
//     box.innerHTML = html;
// }

// // ===================== POPUP UI =====================
// function showRewardPopup(points, rewardName) {
//     const popup = document.getElementById("rewardPopup");
//     const message = document.getElementById("rewardMessage");
//     const text = document.getElementById("rewardText");

//     message.innerText = 🎉 Congratulations — ${points} points!;
//     text.innerHTML = `${rewardName ? <strong>${rewardName}</strong><br> : ""}You unlocked a reward for reaching ${points} points!<br><br>Keep doing more eco-friendly activities to unlock the next one.`;

//     if (popup) popup.style.display = "flex";
// }
// function closeRewardPopup() {
//     const popup = document.getElementById("rewardPopup");
//     if (popup) popup.style.display = "none";
// }

// // ===================== CONFETTI (10s stop) =====================
// let confettiAnimationId = null;
// function startConfettiFor10Seconds() {
//     const canvas = document.getElementById("confettiCanvas");
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");

//     // size canvas
//     canvas.width = window.innerWidth;
//     canvas.height = window.innerHeight;

//     // create pieces
//     const pieces = [];
//     const num = 200;
//     for (let i = 0; i < num; i++) {
//         pieces.push({
//             x: Math.random() * canvas.width,
//             y: Math.random() * -canvas.height,
//             size: 6 + Math.random() * 8,
//             color: randomColor(),
//             speed: 2 + Math.random() * 4,
//             rot: Math.random() * 360,
//             rotSpeed: (Math.random() - 0.5) * 6
//         });
//     }

//     function randomColor() {
//         const colors = ["#ff4d4d", "#ffcc00", "#33cc33", "#3399ff", "#ff66cc", "#66cc66", "#ff9933"];
//         return colors[Math.floor(Math.random() * colors.length)];
//     }

//     // animation loop
//     function animate() {
//         ctx.clearRect(0, 0, canvas.width, canvas.height);
//         for (let p of pieces) {
//             p.y += p.speed;
//             p.rot += p.rotSpeed;
//             if (p.y > canvas.height + 20) p.y = -20;
//             ctx.save();
//             ctx.translate(p.x, p.y);
//             ctx.rotate((p.rot * Math.PI) / 180);
//             ctx.fillStyle = p.color;
//             ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
//             ctx.restore();
//         }
//         confettiAnimationId = requestAnimationFrame(animate);
//     }
//     animate();

//     // stop after 10 seconds and clear
//     setTimeout(() => {
//         if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);
//         ctx.clearRect(0, 0, canvas.width, canvas.height);
//         confettiAnimationId = null;
//     }, 10000);
// }

// // ===================== INITIAL LOAD =====================
// updateDashboard();


// // Reward Milestones in order
// const rewardTargets = [100, 500, 1000, 1500, 2000, 3000];

// function getNextTarget(total) {
//     for (let t of rewardTargets) {
//         if (total < t) return t;
//     }
//     return total + 1000; // if user surpasses all rewards
// }

// function checkForMilestone(totalPoints) {

//     let milestones = JSON.parse(localStorage.getItem("rewardMilestones"));
//     let nextTarget = getNextTarget(totalPoints);

//     // Did user just reach (or pass) next reward milestone?
//     if (totalPoints >= nextTarget && !milestones.includes(nextTarget)) {

//         milestones.push(nextTarget);
//         localStorage.setItem("rewardMilestones", JSON.stringify(milestones));

//         // Reward name mapping
//         let rewardName = "";
//         if (nextTarget === 100) rewardName = "Green Starter";
//         else if (nextTarget === 500) rewardName = "Eco Warrior";
//         else if (nextTarget === 1000) rewardName = "Planet Protector";
//         else rewardName = "Eco Legend";

//         // Popup + confetti
//         showRewardPopup(nextTarget, rewardName);
//         startConfettiFor10Seconds();
//     }
// }

// function updateDashboard() {

//     let total = parseInt(localStorage.getItem("totalPoints") || "0", 10);

//     // Update left card
//     const currentEl = document.getElementById("currentScore");
//     if (currentEl) currentEl.innerText = total + " pts";

//     // Update right card
//     const targetEl = document.getElementById("targetScore");
//     if (targetEl) targetEl.innerText = getNextTarget(total) + " pts";

//     // Recent activities
//     loadRecentActivities();

//     // Rewards list below
//     displayRewards();
// }














/****************************************************
 * ECO TRACK - FINAL SCRIPT.JS (FULL WORKING VERSION)
 * Features:
 * ✔ Auto points based on activity type
 * ✔ Toast notification
 * ✔ Milestones & rewards (100, 500, 1000…)
 * ✔ Next Target auto update
 * ✔ Popup reward message
 * ✔ Confetti celebration (10 sec)
 * ✔ Reward section update
 * ✔ Recent activity list
 * ✔ NO weekly score
 ****************************************************/

//****************************************************
 

// ================================================
// INITIAL STORAGE
// ================================================
if (!localStorage.getItem("activities")) localStorage.setItem("activities", JSON.stringify([]));
if (!localStorage.getItem("totalPoints")) localStorage.setItem("totalPoints", "0");
if (!localStorage.getItem("rewardMilestones")) localStorage.setItem("rewardMilestones", JSON.stringify([]));
if (!localStorage.getItem("earnedRewards")) localStorage.setItem("earnedRewards", JSON.stringify([]));


// ================================================
// AUTO POINTS BASED ON ACTIVITY
// ================================================
function determinePoints(title, category, hasImage) {
    const t = (title || "").toLowerCase();
    const c = (category || "").toLowerCase();
    const photoBonus = hasImage ? 5 : 0;

    if (t.includes("plant") || t.includes("tree"))
        return Math.floor(50 + Math.random() * 21) + photoBonus;

    if (t.includes("recycle") || c.includes("recycle"))
        return Math.floor(8 + Math.random() * 13) + photoBonus;

    if (t.includes("plastic") || t.includes("avoid"))
        return Math.floor(5 + Math.random() * 11) + photoBonus;

    if (t.includes("walk") || t.includes("cycle"))
        return Math.floor(10 + Math.random() * 21) + photoBonus;

    if (t.includes("clean"))
        return Math.floor(20 + Math.random() * 21) + photoBonus;

    return Math.floor(5 + Math.random() * 46) + photoBonus;
}


// ================================================
// TOAST NOTIFICATION
// ================================================
function showToast(msg, duration = 2000) {
    let toast = document.getElementById("ecotoast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "ecotoast";
        toast.style.cssText = `
            position: fixed; left: 50%; transform: translateX(-50%);
            bottom: 40px; padding: 12px 22px; background: rgba(0,0,0,0.85);
            color: white; border-radius: 20px; font-size: 16px; opacity: 0;
            transition: 0.3s; z-index: 9999;
        `;
        document.body.appendChild(toast);
    }

    toast.innerText = msg;
    toast.style.opacity = "1";
    toast.style.bottom = "60px";

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.bottom = "40px";
    }, duration);
}


// ================================================
// FORM SUBMISSION
// ================================================
document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".form-box");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = form.querySelectorAll("input");
        const title = inputs[0].value.trim();
        const category = inputs[1].value.trim();
        const fileInput = document.getElementById("ecoImage");
        const date = inputs[3].value;

        if (!title) return showToast("Please enter activity title!");
        if (!date) return showToast("Please select a date!");

        const hasImage = fileInput.files.length > 0;
        const points = determinePoints(title, category, hasImage);

        const newAct = { title, category, points, date, hasImage };

        let all = JSON.parse(localStorage.getItem("activities"));
        all.push(newAct);
        localStorage.setItem("activities", JSON.stringify(all));

        let total = parseInt(localStorage.getItem("totalPoints"));
        total += points;
        localStorage.setItem("totalPoints", total);

        showToast('You gained ${points} points!');

        checkForMilestone(total);
        updateDashboard();

        form.reset();
    });

    updateDashboard();
});


// ================================================
// TARGET SYSTEM
// ================================================
function getNextTarget(total) {
    return Math.ceil(total / 100) * 100 || 100;
}


// ================================================
// CHECK MILESTONE (EVERY 100 POINTS)
// ================================================
function checkForMilestone(totalPoints) {

    const milestone = Math.floor(totalPoints / 100) * 100;
    if (milestone < 100) return;  // first milestone starts at 100

    let achieved = JSON.parse(localStorage.getItem("rewardMilestones"));

    // Already celebrated? skip
    if (achieved.includes(milestone)) return;

    achieved.push(milestone);
    localStorage.setItem("rewardMilestones", JSON.stringify(achieved));

    let reward = "Eco Hero";
    if (milestone === 100) reward = "Green Starter";
    else if (milestone === 500) reward = "Eco Warrior";
    else if (milestone === 1000) reward = "Planet Protector";

    let earned = JSON.parse(localStorage.getItem("earnedRewards"));
    if (!earned.includes(reward)) {
        earned.push(reward);
        localStorage.setItem("earnedRewards", JSON.stringify(earned));
    }

    showRewardPopup(milestone, reward);
    startConfettiFor10Seconds();
}


// ================================================
// UPDATE DASHBOARD UI
// ================================================
function updateDashboard() {

    const total = parseInt(localStorage.getItem("totalPoints"));

    const curr = document.getElementById("currentScore");
    if (curr) curr.innerText = total + " pts";

    const target = document.getElementById("targetScore");
    if (target) target.innerText = getNextTarget(total) + " pts";

    loadRecentActivities();
    displayRewards();
}


// ================================================
// RECENT ACTIVITIES
// ================================================
function loadRecentActivities() {
    const list = document.querySelector(".activity-list");
    const acts = JSON.parse(localStorage.getItem("activities"));

    list.innerHTML = "";

    acts.slice(-5).reverse().forEach(a => {
        list.innerHTML += `
            <li><strong>${a.title}</strong> — ${a.points} pts (${a.date}) ${a.hasImage ? "📷" : ""}</li>
        `;
    });
}


// ================================================
// POPUP
// ================================================
function showRewardPopup(points, rewardName) {

    const popup = document.getElementById("rewardPopup");
    const msg = document.getElementById("rewardMessage");
    const text = document.getElementById("rewardText");

    msg.innerHTML = '🎉 Congratulations!';
    text.innerHTML = `
        You reached <strong>${points} points!</strong><br>
        Reward Unlocked: <strong>${rewardName}</strong> 🌟<br><br>
        Keep doing eco-friendly activities!`;

    popup.style.display = "flex";
}

function closeRewardPopup() {
    document.getElementById("rewardPopup").style.display = "none";
}


// ================================================
// IMPROVED REWARD SECTION (Shows Why You Got Reward)
// ================================================
function displayRewards() {
    const box = document.getElementById("rewardBox");
    const earned = JSON.parse(localStorage.getItem("earnedRewards"));

    if (!earned || earned.length === 0) {
        box.innerHTML = `
            <p>No rewards yet. Keep earning points! 🌱</p>
        `;
        return;
    }

    let html = "";

    earned.forEach(reward => {
        if (reward === "Green Starter") {
            html += `
                <div class="reward-earned">
                    <strong>🎉 Green Starter</strong>
                    <p>You unlocked this reward after reaching 100 points! 🌱</p>
                </div><br>
            `;
        }

        if (reward === "Eco Warrior") {
            html += `
                <div class="reward-earned">
                    <strong>🔥 Eco Warrior</strong>
                    <p>You became an Eco Warrior by scoring 500 points! 💪</p>
                </div><br>
            `;
        }

        if (reward === "Planet Protector") {
            html += `
                <div class="reward-earned">
                    <strong>🌎 Planet Protector</strong>
                    <p>You reached 1000 points and became a protector of our planet! 🌍</p>
                </div><br>
            `;
        }

        if (reward === "Eco Hero") {
            html += `
                <div class="reward-earned">
                    <strong>🌟 Eco Hero</strong>
                    <p>You crossed another 100-point milestone! Keep going! 💚</p>
                </div><br>
            `;
        }
    });

    box.innerHTML = html;
}



// ================================================
// CONFETTI 10 SECONDS
// ================================================
let confettiAnimationId = null;

function startConfettiFor10Seconds() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    for (let i = 0; i < 200; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            size: 6 + Math.random() * 6,
            color: ["#ff4d4d","#ffcc00","#33cc33","#3399ff","#ff66cc"][Math.floor(Math.random()*5)],
            speed: 2 + Math.random() * 4
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(p => {
            p.y += p.speed;
            if (p.y > canvas.height) p.y = -10;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        });

        confettiAnimationId = requestAnimationFrame(animate);
    }

    animate();

    setTimeout(() => {
        cancelAnimationFrame(confettiAnimationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 10000);
}