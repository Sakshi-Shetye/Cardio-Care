// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// // Append messages
// function appendMessage(message, sender="bot"){
//     const wrapper=document.createElement("div");
//     wrapper.classList.add("flex","items-end","gap-2","animate-fade-in");
//     if(sender==="bot"){
//         wrapper.innerHTML=`<div class="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700 shrink-0"></div>
//         <div class="flex flex-col space-y-1 max-w-[80%]">
//             <div class="bg-gray-200 dark:bg-gray-700 p-3 rounded-lg rounded-bl-none text-gray-900 dark:text-gray-100">${message}</div>
//             <button onclick="speak('${message.replaceAll("'", "\\'")}')" class="text-xs text-gray-600 dark:text-gray-300 hover:text-red-600">🔊</button>
//         </div>`;
//     } else {
//         wrapper.classList.add("justify-end");
//         wrapper.innerHTML=`<div class="flex flex-col space-y-1 max-w-[80%] items-end">
//             <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//         </div>`;
//     }
//     chatMain.appendChild(wrapper);
//     chatMain.scrollTop = chatMain.scrollHeight;
// }

// // TTS
// function speak(text){
//     const speech=new SpeechSynthesisUtterance(text);
//     speech.lang="en-IN"; speech.rate=1; speech.pitch=1;
//     window.speechSynthesis.speak(speech);
// }

// // Emergency detection
// function checkEmergency(text){
//     const keywords=["emergency","chest pain","heart attack","pain in chest"];
//     text=text.toLowerCase();
//     return keywords.some(k=>text.includes(k));
// }

// // Get hospitals
// async function getHospitals(budget=null){
//     let url="http://localhost:3000/api/hospitals";
//     if(budget) url+=`?budget=${budget}`;
//     try{ const res=await fetch(url); return await res.json(); }
//     catch(e){ console.error(e); return []; }
// }

// // Hospital query
// async function checkHospitalRequest(message){
//     message=message.toLowerCase();
//     if(message.includes("hospital") || message.includes("nearby") || message.includes("ambulance")){
//         let budget=null;
//         if(message.includes("low")) budget="low";
//         else if(message.includes("medium")) budget="medium";
//         else if(message.includes("high")) budget="high";
//         const hospitals = await getHospitals(budget);
//         if(hospitals.length===0){ appendMessage("No hospitals found.","bot"); speak("No hospitals found"); return true;}
//         let msg="🏥 Here are hospitals you can visit:\n";
//         hospitals.forEach((h,i)=>msg+=`${i+1}. ${h.name} (${h.distance} km, ${h.type}, ${h.cost} cost)\n`);
//         appendMessage(msg,"bot"); speak(msg); return true;
//     }
//     return false;
// }

// // Send message
// async function sendMessage(){
//     const message=userInput.value.trim(); if(!message) return;
//     appendMessage(message,"user"); userInput.value="";
//     if(checkEmergency(message)){
//         const msg="🚨 Emergency detected! Call 108 immediately. Nearby hospitals:\n1. Apollo (5 km)\n2. GSVM (8 km)\n3. Heartline Clinic (10 km)";
//         appendMessage(msg,"bot"); speak(msg); return;
//     }
//     const handled=await checkHospitalRequest(message); if(handled) return;
//     appendMessage("Thinking...","bot");
//     try{
//         const res=await fetch("http://localhost:3000/api/chat",{
//             method:"POST", headers:{"Content-Type":"application/json"},
//             body:JSON.stringify({message})
//         });
//         const data=await res.json();
//         chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//         appendMessage(data.reply,"bot"); speak(data.reply);
//     } catch(err){
//         chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//         appendMessage("⚠️ AI service unavailable.","bot"); speak("AI service unavailable");
//         console.error(err);
//     }
// }

// // File upload
// fileInput.addEventListener("change", async e=>{
//     const file=e.target.files[0]; if(!file) return;
//     appendMessage(`📎 Received report: ${file.name}`,"bot"); speak(`Received report ${file.name}`);
//     const formData=new FormData(); formData.append("report", file);
//     try{
//         const res=await fetch("http://localhost:3000/api/upload",{method:"POST", body:formData});
//         const data=await res.json();
//         appendMessage(data.message,"bot"); speak(data.message);
//     } catch(err){ appendMessage("⚠️ Failed to upload file.","bot"); speak("Failed to upload file"); console.error(err);}
// });

// // Event listeners
// sendBtn.addEventListener("click",sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();});






















// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");
// let currentSpeech = null;

// // Append messages
// function appendMessage(message, sender="bot"){
//   const wrapper=document.createElement("div");
//   wrapper.classList.add("flex","items-end","gap-2","animate-fade-in");
//   if(sender==="bot"){
//     wrapper.innerHTML=`
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[80%]">
//         <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${message}</div>
//         <button onclick="speakToggle(this, \`${message.replaceAll('`','\\`')}\`)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//       </div>`;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML=`<div class="flex flex-col space-y-1 max-w-[80%] items-end">
//       <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//     </div>`;
//   }
//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// // TTS toggle
// function speakToggle(btn, text){
//   if(currentSpeech){
//     window.speechSynthesis.cancel();
//     currentSpeech=null;
//     btn.innerText="🔊";
//   } else {
//     currentSpeech=new SpeechSynthesisUtterance(text);
//     currentSpeech.lang="en-IN";
//     currentSpeech.rate=1; currentSpeech.pitch=1;
//     window.speechSynthesis.speak(currentSpeech);
//     btn.innerText="⏹️";
//     currentSpeech.onend=()=>{ currentSpeech=null; btn.innerText="🔊"; }
//   }
// }

// // Emergency detection
// function checkEmergency(text){
//   const keywords=["emergency","chest pain","heart attack","pain in chest"];
//   text=text.toLowerCase();
//   return keywords.some(k=>text.includes(k));
// }

// // Get hospitals
// async function checkHospitalRequest(message){
//   message = message.toLowerCase();
//   if(message.includes("hospital") || message.includes("nearby") || message.includes("ambulance")){
//     let budget = null;
//     if(message.includes("low")) budget = "low";
//     else if(message.includes("medium")) budget = "medium";
//     else if(message.includes("high")) budget = "high";

//     const hospitals = await getHospitals(budget);
//     if(hospitals.length === 0){
//       appendMessage("No hospitals found.","bot");
//       return true;
//     }

//     // Build HTML table
//     let msg = `<table class="min-w-full border border-gray-300">
//       <thead class="bg-gray-200">
//         <tr>
//           <th class="p-2 border">#</th>
//           <th class="p-2 border">Hospital Name</th>
//           <th class="p-2 border">Distance (km)</th>
//           <th class="p-2 border">Type</th>
//           <th class="p-2 border">Cost</th>
//           <th class="p-2 border">Phone</th>
//           <th class="p-2 border">Email</th>
//         </tr>
//       </thead>
//       <tbody>`;

//     hospitals.forEach((h, i) => {
//       msg += `<tr class="hover:bg-gray-100">
//         <td class="p-2 border text-center">${i+1}</td>
//         <td class="p-2 border"><a href="https://www.google.com/maps/search/${encodeURIComponent(h.name)}" target="_blank" class="text-red-600 hover:underline">${h.name}</a></td>
//         <td class="p-2 border text-center">${h.distance}</td>
//         <td class="p-2 border text-center">${h.type}</td>
//         <td class="p-2 border text-center">${h.cost}</td>
//         <td class="p-2 border text-center"><a href="tel:${h.phone}" class="text-red-600 hover:underline">${h.phone}</a></td>
//         <td class="p-2 border text-center"><a href="mailto:${h.email}" class="text-red-600 hover:underline">${h.email}</a></td>
//       </tr>`;
//     });

//     msg += `</tbody></table>`;
//     appendMessage(msg, "bot");
//     return true;
//   }
//   return false;
// }


// // Send message
// async function sendMessage(){
//   const message=userInput.value.trim(); if(!message) return;
//   appendMessage(message,"user"); userInput.value="";
//   if(checkEmergency(message)){
//     const msg="🚨 Emergency detected! Call 108 immediately.";
//     appendMessage(msg,"bot"); return;
//   }
//   const handled=await checkHospitalRequest(message); if(handled) return;
//   appendMessage("Thinking...","bot");
//   try{
//     const res=await fetch("http://localhost:3000/api/chat",{
//       method:"POST", headers:{"Content-Type":"application/json"},
//       body:JSON.stringify({message})
//     });
//     const data=await res.json();
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//     appendMessage(data.reply,"bot");
//   } catch(err){
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//     appendMessage("⚠️ AI service unavailable.","bot"); console.error(err);
//   }
// }

// // File upload
// fileInput.addEventListener("change", async e=>{
//   const file=e.target.files[0]; if(!file) return;
//   appendMessage(`📎 Received report: ${file.name}`,"bot");
//   const formData=new FormData(); formData.append("report", file);
//   try{
//     const res=await fetch("http://localhost:3000/api/upload",{method:"POST", body:formData});
//     const data=await res.json();
//     appendMessage(data.message,"bot");
//     if(data.fileText){
//       const res2=await fetch("http://localhost:3000/api/chat",{
//         method:"POST", headers:{"Content-Type":"application/json"},
//         body:JSON.stringify({message:"Please summarize this medical report:", fileText:data.fileText})
//       });
//       const reply=await res2.json();
//       appendMessage(reply.reply,"bot");
//     }
//   } catch(err){ appendMessage("⚠️ Failed to upload file.","bot"); console.error(err);}
// });

// // Event listeners
// sendBtn.addEventListener("click",sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();});



// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let speaking = false;
// let speech;

// function appendMessage(message, sender="bot"){
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex","items-end","gap-2","animate-fade-in");
//   if(sender==="bot"){
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[80%]">
//         <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${message}</div>
//         <button onclick="toggleSpeak('${message.replaceAll("'", "\\'")}')" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//       </div>`;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//       </div>`;
//   }
//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// // TTS toggle
// function toggleSpeak(text){
//   if(speaking){
//     window.speechSynthesis.cancel();
//     speaking=false;
//   } else {
//     speech = new SpeechSynthesisUtterance(text);
//     speech.lang = "en-IN";
//     speech.rate = 1; speech.pitch = 1;
//     window.speechSynthesis.speak(speech);
//     speaking=true;
//     speech.onend = ()=>speaking=false;
//   }
// }

// // Emergency detection
// function checkEmergency(text){
//   const keywords=["emergency","chest pain","heart attack","pain in chest"];
//   text=text.toLowerCase();
//   return keywords.some(k=>text.includes(k));
// }

// // Hospitals
// async function getHospitals(budget=null){
//   let url="http://localhost:3000/api/hospitals";
//   if(budget) url+=`?budget=${budget}`;
//   try{ const res=await fetch(url); return await res.json(); }
//   catch(e){ console.error(e); return []; }
// }

// async function checkHospitalRequest(message){
//   message=message.toLowerCase();
//   if(message.includes("hospital") || message.includes("nearby") || message.includes("ambulance")){
//     let budget=null;
//     if(message.includes("low")) budget="low";
//     else if(message.includes("medium")) budget="medium";
//     else if(message.includes("high")) budget="high";
//     const hospitals = await getHospitals(budget);
//     if(hospitals.length===0){ appendMessage("No hospitals found.","bot"); toggleSpeak("No hospitals found"); return true;}
//     let msg="🏥 Nearby hospitals:\n";
//     hospitals.forEach((h,i)=>{
//       msg+=`${i+1}. <a href="https://www.google.com/maps/search/${encodeURIComponent(h.name)}" target="_blank">${h.name}</a> (${h.distance} km, ${h.type}, ${h.cost} cost) - 📞 <a href="tel:${h.phone}">${h.phone}</a> - ✉️ <a href="mailto:${h.email}">${h.email}</a>\n`;
//     });
//     appendMessage(msg,"bot"); toggleSpeak(msg);
//     return true;
//   }
//   return false;
// }

// // Send message
// async function sendMessage(){
//   const message = userInput.value.trim(); if(!message) return;
//   appendMessage(message,"user"); userInput.value="";
//   if(checkEmergency(message)){
//     const msg="🚨 Emergency detected! Call 108 immediately. Nearby hospitals:\n1. Apollo\n2. GSVM\n3. Heartline Clinic";
//     appendMessage(msg,"bot"); toggleSpeak(msg); return;
//   }
//   const handled = await checkHospitalRequest(message); if(handled) return;
//   appendMessage("Thinking...","bot");
//   try{
//     const res = await fetch("http://localhost:3000/api/chat",{
//       method:"POST",
//       headers:{"Content-Type":"application/json"},
//       body:JSON.stringify({message})
//     });
//     const data = await res.json();
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//     appendMessage(data.reply,"bot"); toggleSpeak(data.reply);
//   } catch(err){
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//     appendMessage("⚠️ AI service unavailable.","bot"); toggleSpeak("AI service unavailable"); console.error(err);
//   }
// }

// // File upload
// fileInput.addEventListener("change", async e=>{
//   const file = e.target.files[0]; if(!file) return;
//   appendMessage(`📎 Received report: ${file.name}`,"bot"); toggleSpeak(`Received report ${file.name}`);
//   const formData = new FormData(); formData.append("report", file);
//   try{
//     const res = await fetch("http://localhost:3000/api/upload", {method:"POST", body:formData});
//     const data = await res.json();
//     appendMessage(data.message,"bot"); toggleSpeak(data.message);
//     // Send file content to Gemini for analysis
//     const res2 = await fetch("http://localhost:3000/api/chat",{
//       method:"POST",
//       headers:{"Content-Type":"application/json"},
//       body:JSON.stringify({message:"Analyze the uploaded report", fileText: data.fileText})
//     });
//     const analysis = await res2.json();
//     appendMessage(analysis.reply,"bot"); toggleSpeak(analysis.reply);
//   } catch(err){
//     appendMessage("⚠️ Failed to upload file.","bot"); toggleSpeak("Failed to upload file"); console.error(err);
//   }
// });

// // Event listeners
// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();});



// // bot.js (FULLY CORRECTED)
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let currentSpeech = null;

// // Helper to remove the last 'Thinking...' message
// function removeThinkingMessage() {
//     const lastMessage = chatMain.querySelector(".thinking-message:last-child");
//     if (lastMessage) {
//         lastMessage.remove();
//     }
// }

// // Append messages (enhanced to handle 'isThinking')
// function appendMessage(message, sender = "bot", isThinking = false) {
//     const wrapper = document.createElement("div");
//     wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");
    
//     // 🎯 FIX: Correctly handling the "Thinking..." message element
//     if (isThinking) {
//         wrapper.classList.add("thinking-message", "justify-start");
//         wrapper.innerHTML = `<div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//                              <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900 font-medium">Thinking...</div>`;
//     } else if (sender === "bot") {
//         wrapper.innerHTML = `
//             <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//             <div class="flex flex-col space-y-1 max-w-[80%]">
//                 <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${message}</div>
//                 <button onclick="toggleSpeak(this, \`${message.replaceAll('`', '\\`').replaceAll('\'', '\\\'')}\`)" class="text-xs text-gray-600 hover:text-red-600 w-fit">🔊</button>
//             </div>`;
//     } else {
//         wrapper.classList.add("justify-end");
//         wrapper.innerHTML = `<div class="flex flex-col space-y-1 max-w-[80%] items-end">
//             <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//         </div>`;
//     }
//     chatMain.appendChild(wrapper);
//     chatMain.scrollTop = chatMain.scrollHeight;
// }

// // TTS toggle
// function toggleSpeak(btn, text) {
//     if (currentSpeech) {
//         window.speechSynthesis.cancel();
//         currentSpeech = null;
//         btn.innerText = "🔊";
//     } else {
//         currentSpeech = new SpeechSynthesisUtterance(text);
//         currentSpeech.lang = "en-IN";
//         currentSpeech.rate = 1; currentSpeech.pitch = 1;
//         window.speechSynthesis.speak(currentSpeech);
//         btn.innerText = "⏹️"; 
//         currentSpeech.onend = () => { currentSpeech = null; btn.innerText = "🔊"; }
//     }
// }

// // 🎯 FIX: FUZZY MATCHING LOGIC (allows for typos like 'nerby' or 'hsptal')
// function fuzzilyCheckKeywords(text, keywords) {
//     const tokens = text.toLowerCase().split(/\s+/);
//     for (const token of tokens) {
//         for (const keyword of keywords) {
//             // Check if the first 3 characters of the token match the keyword
//             if (token.length >= 3 && keyword.toLowerCase().startsWith(token.substring(0, 3))) {
//                 return true;
//             }
//         }
//     }
//     return false;
// }

// // Emergency detection (using fuzzy logic)
// function checkEmergency(text) {
//     const keywords = ["emergency", "chest pain", "heart attack", "pain in chest", "999", "ambulance", "911", "108"];
//     return fuzzilyCheckKeywords(text, keywords);
// }

// // Get hospitals
// async function getHospitals(budget=null){
//   let url="http://localhost:3000/api/hospitals";
//   if(budget) url+=`?budget=${budget}`;
//   try{ const res=await fetch(url); return await res.json(); }
//   catch(e){ console.error(e); return []; }
// }

// async function checkHospitalRequest(message){
//     message = message.toLowerCase();
//     const hospitalKeywords = ["hospital", "nearby", "ambulance", "clinic", "specialist", "heart center"];
    
//     if (fuzzilyCheckKeywords(message, hospitalKeywords)) {
//         appendMessage("", "bot", true); // Add thinking message
        
//         let budget = null;
//         if (fuzzilyCheckKeywords(message, ["low", "cheap", "govt"])) budget = "low";
//         else if (fuzzilyCheckKeywords(message, ["medium", "normal"])) budget = "medium";
//         else if (fuzzilyCheckKeywords(message, ["high", "expensive"])) budget = "high";

//         const hospitals = await getHospitals(budget);
//         removeThinkingMessage(); // Remove thinking message

//         if (hospitals.length === 0) {
//             appendMessage("No hospitals found that match your criteria.", "bot");
//             return true;
//         }

//         // Build HTML table for clear display
//         let msg = `<div class="overflow-x-auto my-2"><table class="min-w-full border border-gray-300 text-sm">
//           <thead class="bg-red-600 text-white">
//             <tr>
//               <th class="p-2 border">Hospital</th>
//               <th class="p-2 border">Dist (km)</th>
//               <th class="p-2 border">Contact</th>
//             </tr>
//           </thead>
//           <tbody>`;

//         hospitals.forEach((h, i) => {
//             // FIX: Correct Google Maps Link structure
//             const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.name} ${h.location}`)}`;
//             msg += `<tr class="hover:bg-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}">
//                 <td class="p-2 border">
//                     <a href="${mapLink}" target="_blank" class="text-red-600 font-medium hover:underline block">${h.name}</a>
//                     <span class="text-xs text-gray-500">(${h.type}, ${h.cost} cost)</span>
//                 </td>
//                 <td class="p-2 border text-center">${h.distance}</td>
//                 <td class="p-2 border text-center">
//                     <a href="tel:${h.phone}" class="text-blue-500 hover:underline block">${h.phone}</a>
//                     <a href="mailto:${h.email}" class="text-xs text-gray-500 hover:underline block">${h.email}</a>
//                 </td>
//             </tr>`;
//         });

//         msg += `</tbody></table></div>`;
//         appendMessage(`Here are the hospitals near you, sorted by distance ${budget ? `(budget: ${budget} priority)` : ''}: ${msg}`, "bot");
//         return true;
//     }
//     return false;
// }

// // Centralized function to call the chat API
// async function fetchChatResponse(requestBody) {
//     try {
//         const res = await fetch("http://localhost:3000/api/chat", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(requestBody)
//         });
        
//         const data = await res.json();
//         // The server.js now returns the error in 'reply' if HTTP status is bad
//         return data.reply;
//     } catch (err) {
//         console.error('Network or Server Error:', err);
//         return '⚠️ AI service is currently unavailable.';
//     }
// }


// // Send message
// async function sendMessage() {
//   const message = userInput.value.trim(); if(!message) return;
//   appendMessage(message,"user"); userInput.value="";

//   if(checkEmergency(message)){
//     const msg="🚨 **EMERGENCY DETECTED!** Call **108** immediately. Please do not wait to chat. I will list nearby hospitals now.";
//     appendMessage(msg,"bot"); 
//     await checkHospitalRequest("hospital nearby"); 
//     return;
//   }
//   
//   const handled = await checkHospitalRequest(message); if(handled) return;

//   appendMessage("", "bot", true); // Add thinking message
//   try{
//     const reply = await fetchChatResponse({message});
//     
//     removeThinkingMessage();
//     appendMessage(reply,"bot"); 
//   } catch(err){
//     removeThinkingMessage();
//     appendMessage("⚠️ AI service unavailable due to network error.","bot"); console.error(err);
//   }
// }

// // File upload
// fileInput.addEventListener("change", async e=>{
//   const file = e.target.files[0]; if(!file) return;
//   appendMessage(`📎 Received report: ${file.name}`,"user"); 
//   
//   appendMessage("", "bot", true); // Show thinking message for file upload process
//   
//   const formData = new FormData(); formData.append("report", file);
//   try{
//     const res = await fetch("http://localhost:3000/api/upload", {method:"POST", body:formData});
//     
//     if (!res.ok) {
//         const errorData = await res.json();
//         removeThinkingMessage();
//         appendMessage(errorData.error || "⚠️ Failed to upload file.", "bot");
//         return;
//     }
//     
//     const data = await res.json();
//     
//     removeThinkingMessage();
//     appendMessage(data.message, "bot"); 
//     
//     if (data.fileText) {
//         appendMessage("", "bot", true); // Thinking for analysis
//         const prompt = "Please analyze and summarize this medical report, providing key findings, potential risks, and a recommendation in a friendly, empathetic tone.";
//         const reply = await fetchChatResponse({ message: prompt, fileText: data.fileText });
//         removeThinkingMessage();
//         appendMessage(reply, "bot"); // Summary reply
//     }
//   } catch(err){
//     removeThinkingMessage();
//     appendMessage("⚠️ Network error during file upload.","bot"); console.error(err);
//   }
// });

// // Initial Welcome Message
// window.onload = () => {
//     const welcome = "Hello there! I'm your friendly CardioCare Assistant, here to help you with questions about your heart health. How can I assist you today? For example, I can help you: * Find a cardiologist or heart specialist near you * Learn about common heart conditions * Get tips for a heart-healthy diet and exercise routine * Understand common cardiac tests and procedures Just let me know what's on your mind";
//     appendMessage(welcome, "bot");
// };

// // Event listeners
// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();});












// // bot.js (FULLY CORRECTED)
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let currentSpeech = null;
// let awaitingLocation = false; // Tracks if bot is waiting for location input
// let tempBudget = null;        // Stores budget preference if mentioned

// // --- Append message helper ---
// function appendMessage(message, sender = "bot", isThinking = false) {
//     const wrapper = document.createElement("div");
//     wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");

//     if (isThinking) {
//         wrapper.classList.add("thinking-message", "justify-start");
//         wrapper.innerHTML = `
//             <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//             <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900 font-medium">Thinking...</div>
//         `;
//     } else if (sender === "bot") {
//         wrapper.innerHTML = `
//             <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//             <div class="flex flex-col space-y-1 max-w-[80%]">
//                 <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${message}</div>
//                 <button onclick="toggleSpeak(this, \`${message.replaceAll('`','\\`')}\`)" class="text-xs text-gray-600 hover:text-red-600 w-fit">🔊</button>
//             </div>
//         `;
//     } else {
//         wrapper.classList.add("justify-end");
//         wrapper.innerHTML = `
//             <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//                 <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//             </div>
//         `;
//     }
//     chatMain.appendChild(wrapper);
//     chatMain.scrollTop = chatMain.scrollHeight;
// }

// // --- Remove last thinking message ---
// function removeThinkingMessage() {
//     const last = chatMain.querySelector(".thinking-message:last-child");
//     if (last) last.remove();
// }

// // --- TTS ---
// function toggleSpeak(btn, text) {
//     if (currentSpeech) {
//         window.speechSynthesis.cancel();
//         currentSpeech = null;
//         btn.innerText = "🔊";
//     } else {
//         currentSpeech = new SpeechSynthesisUtterance(text);
//         currentSpeech.lang = "en-IN";
//         currentSpeech.rate = 1;
//         currentSpeech.pitch = 1;
//         window.speechSynthesis.speak(currentSpeech);
//         btn.innerText = "⏹️";
//         currentSpeech.onend = () => { currentSpeech = null; btn.innerText = "🔊"; }
//     }
// }

// // --- Fuzzy keyword check ---
// function fuzzilyCheckKeywords(text, keywords) {
//     const tokens = text.toLowerCase().split(/\s+/);
//     for (const token of tokens) {
//         for (const keyword of keywords) {
//             if (token.length >= 3 && keyword.toLowerCase().startsWith(token.substring(0,3))) return true;
//         }
//     }
//     return false;
// }

// // --- Emergency detection ---
// function checkEmergency(text) {
//     const keywords = ["emergency","chest pain","heart attack","pain in chest","999","ambulance","911","108"];
//     return fuzzilyCheckKeywords(text, keywords);
// }

// // --- Get hospitals from server ---
// async function getHospitals(location, budget=null){
//     let url = `http://localhost:3000/api/hospitals?location=${encodeURIComponent(location)}`;
//     if(budget) url += `&budget=${budget}`;
//     try {
//         const res = await fetch(url);
//         return await res.json();
//     } catch(e) {
//         console.error(e);
//         return [];
//     }
// }

// // --- Display hospitals in chat ---
// function displayHospitals(hospitals, budgetText="") {
//     if(hospitals.length === 0) {
//         appendMessage("No hospitals found for your location and criteria.", "bot");
//         return;
//     }
//     let msg = `<div class="overflow-x-auto my-2"><table class="min-w-full border border-gray-300 text-sm">
//         <thead class="bg-red-600 text-white">
//             <tr>
//                 <th class="p-2 border">Hospital</th>
//                 <th class="p-2 border">Dist (km)</th>
//                 <th class="p-2 border">Contact</th>
//             </tr>
//         </thead>
//         <tbody>`;
//     hospitals.forEach((h,i) => {
//         const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name+" "+h.location)}`;
//         msg += `<tr class="hover:bg-gray-100 ${i%2===0?'bg-white':'bg-gray-50'}">
//             <td class="p-2 border">
//                 <a href="${mapLink}" target="_blank" class="text-red-600 font-medium hover:underline block">${h.name}</a>
//                 <span class="text-xs text-gray-500">(${h.type}, ${h.cost})</span>
//             </td>
//             <td class="p-2 border text-center">${h.distance}</td>
//             <td class="p-2 border text-center">
//                 <a href="tel:${h.phone}" class="text-blue-500 hover:underline block">📞 ${h.phone}</a>
//                 <a href="mailto:${h.email}" class="text-xs text-gray-500 hover:underline block">✉️ ${h.email}</a>
//             </td>
//         </tr>`;
//     });
//     msg += `</tbody></table></div>`;
//     appendMessage(`Here are nearby hospitals ${budgetText}: ${msg}`, "bot");
// }

// // --- Check if message asks for hospitals ---
// async function checkHospitalRequest(message){
//     const hospitalKeywords = ["hospital","nearby","ambulance","clinic","specialist","heart center"];
//     if(awaitingLocation){
//         const location = message.trim();
//         appendMessage("", "bot", true);
//         const hospitals = await getHospitals(location, tempBudget);
//         removeThinkingMessage();
//         displayHospitals(hospitals, tempBudget ? `(budget: ${tempBudget})` : "");
//         awaitingLocation = false;
//         tempBudget = null;
//         return true;
//     }
//     if(fuzzilyCheckKeywords(message,hospitalKeywords)){
//         // Detect budget if mentioned
//         if(fuzzilyCheckKeywords(message, ["low","cheap","govt"])) tempBudget="low";
//         else if(fuzzilyCheckKeywords(message, ["medium","normal"])) tempBudget="medium";
//         else if(fuzzilyCheckKeywords(message, ["high","expensive"])) tempBudget="high";
//         appendMessage("Please type your location so I can suggest nearby hospitals.", "bot");
//         awaitingLocation = true;
//         return true;
//     }
//     return false;
// }

// // --- Chat API ---
// async function fetchChatResponse(requestBody){
//     try{
//         const res = await fetch("http://localhost:3000/api/chat",{
//             method:"POST",
//             headers:{"Content-Type":"application/json"},
//             body:JSON.stringify(requestBody)
//         });
//         const data = await res.json();
//         return data.reply;
//     } catch(err){
//         console.error(err);
//         return '⚠️ AI service is currently unavailable.';
//     }
// }

// // --- Send message ---
// async function sendMessage(){
//     const message = userInput.value.trim();
//     if(!message) return;
//     appendMessage(message,"user");
//     userInput.value="";

//     // Emergency check
//     if(checkEmergency(message)){
//         appendMessage("🚨 **EMERGENCY DETECTED!** Call **108** immediately. Listing nearby hospitals...", "bot");
//         await checkHospitalRequest("hospital nearby");
//         return;
//     }

//     // Hospital check
//     const handled = await checkHospitalRequest(message);
//     if(handled) return;

//     // Normal AI reply
//     appendMessage("", "bot", true);
//     const reply = await fetchChatResponse({message});
//     removeThinkingMessage();
//     appendMessage(reply,"bot");
// }

// // --- File upload ---
// fileInput.addEventListener("change", async e=>{
//     const file = e.target.files[0];
//     if(!file) return;
//     appendMessage(`📎 Received report: ${file.name}`,"user");
//     appendMessage("", "bot", true);

//     const formData = new FormData(); formData.append("report", file);
//     try{
//         const res = await fetch("http://localhost:3000/api/upload", {method:"POST", body:formData});
//         if(!res.ok){
//             const errData = await res.json();
//             removeThinkingMessage();
//             appendMessage(errData.error || "⚠️ Failed to upload file.", "bot");
//             return;
//         }
//         const data = await res.json();
//         removeThinkingMessage();
//         appendMessage(data.message,"bot");
//         if(data.fileText){
//             appendMessage("", "bot", true);
//             const prompt = "Analyze this medical report and summarize key findings and recommendations.";
//             const reply = await fetchChatResponse({message:prompt,fileText:data.fileText});
//             removeThinkingMessage();
//             appendMessage(reply,"bot");
//         }
//     } catch(err){
//         removeThinkingMessage();
//         appendMessage("⚠️ Network error during file upload.","bot");
//         console.error(err);
//     }
// });

// // --- Welcome message ---
// window.onload = ()=>{
//     const welcome = "Hello! I'm your CardioCare Assistant. I can help with heart health queries, find nearby hospitals, or analyze reports.";
//     appendMessage(welcome,"bot");
// };

// // --- Event listeners ---
// sendBtn.addEventListener("click",sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();});










// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let currentSpeech = null;
// let awaitingLocation = false;
// let tempBudget = null;

// // --- Append messages ---
// function appendMessage(message, sender = "bot", isThinking = false) {
//     const wrapper = document.createElement("div");
//     wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");

//     if (isThinking) {
//         wrapper.classList.add("thinking-message", "justify-start");
//         wrapper.innerHTML = `
//             <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//             <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900 font-medium">Thinking...</div>
//         `;
//     } else if (sender === "bot") {
//         wrapper.innerHTML = `
//             <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//             <div class="flex flex-col space-y-1 max-w-[80%]">
//                 <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${message}</div>
//                 <button onclick="toggleSpeak(this, \`${message.replaceAll('`','\\`')}\`)" class="text-xs text-gray-600 hover:text-red-600 w-fit">🔊</button>
//             </div>
//         `;
//     } else {
//         wrapper.classList.add("justify-end");
//         wrapper.innerHTML = `
//             <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//                 <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//             </div>
//         `;
//     }

//     chatMain.appendChild(wrapper);
//     chatMain.scrollTop = chatMain.scrollHeight;
// }

// function removeThinkingMessage() {
//     const last = chatMain.querySelector(".thinking-message:last-child");
//     if (last) last.remove();
// }

// // --- TTS ---
// function toggleSpeak(btn, text) {
//     if (currentSpeech) {
//         window.speechSynthesis.cancel();
//         currentSpeech = null;
//         btn.innerText = "🔊";
//     } else {
//         currentSpeech = new SpeechSynthesisUtterance(text);
//         currentSpeech.lang = "en-IN";
//         currentSpeech.rate = 1;
//         currentSpeech.pitch = 1;
//         window.speechSynthesis.speak(currentSpeech);
//         btn.innerText = "⏹️";
//         currentSpeech.onend = () => { currentSpeech = null; btn.innerText = "🔊"; }
//     }
// }

// // --- Fuzzy keyword ---
// function fuzzilyCheckKeywords(text, keywords) {
//     const tokens = text.toLowerCase().split(/\s+/);
//     for (const token of tokens) {
//         for (const keyword of keywords) {
//             if (token.length >= 3 && keyword.toLowerCase().startsWith(token.substring(0,3))) return true;
//         }
//     }
//     return false;
// }

// // --- Emergency check ---
// function checkEmergency(text) {
//     const keywords = ["emergency","chest pain","heart attack","pain in chest","999","ambulance","911","108"];
//     return fuzzilyCheckKeywords(text, keywords);
// }

// // --- Get hospitals ---
// async function getHospitals(location, budget=null){
//     let url = `http://localhost:3000/api/hospitals?location=${encodeURIComponent(location)}`;
//     if(budget) url += `&budget=${budget}`;
//     try {
//         const res = await fetch(url);
//         const data = await res.json();
//         return data.hospitals || [];
//     } catch(e) {
//         console.error(e);
//         return [];
//     }
// }

// // --- Display hospitals ---
// function displayHospitals(hospitals, budgetText="") {
//     if(hospitals.length === 0) {
//         appendMessage("No hospitals found for your location and criteria.", "bot");
//         return;
//     }
//     let msg = `<div class="overflow-x-auto my-2"><table class="min-w-full border border-gray-300 text-sm">
//         <thead class="bg-red-600 text-white">
//             <tr>
//                 <th class="p-2 border">Hospital</th>
//                 <th class="p-2 border">Dist (km)</th>
//                 <th class="p-2 border">Contact</th>
//             </tr>
//         </thead>
//         <tbody>`;
//     hospitals.forEach((h,i) => {
//         msg += `<tr class="hover:bg-gray-100 ${i%2===0?'bg-white':'bg-gray-50'}">
//             <td class="p-2 border">
//                 <a href="${h.mapLink}" target="_blank" class="text-red-600 font-medium hover:underline block">${h.name}</a>
//                 <span class="text-xs text-gray-500">(${h.type}, ${h.cost})</span>
//             </td>
//             <td class="p-2 border text-center">${h.distance}</td>
//             <td class="p-2 border text-center">
//                 <a href="tel:${h.phone}" class="text-blue-500 hover:underline block">📞 ${h.phone}</a>
//                 <a href="mailto:${h.email}" class="text-xs text-gray-500 hover:underline block">✉️ ${h.email}</a>
//             </td>
//         </tr>`;
//     });
//     msg += `</tbody></table></div>`;
//     appendMessage(`Here are nearby hospitals ${budgetText}: ${msg}`, "bot");
// }

// // --- Check hospital requests ---
// async function checkHospitalRequest(message){
//     const hospitalKeywords = ["hospital","nearby","ambulance","clinic","specialist","heart center"];

//     if(awaitingLocation){
//         const location = message.trim();
//         appendMessage("", "bot", true);
//         await new Promise(r=>setTimeout(r,200)); // small delay to show "Thinking..."
//         const hospitals = await getHospitals(location, tempBudget);
//         removeThinkingMessage();
//         displayHospitals(hospitals, tempBudget ? `(budget: ${tempBudget})` : "");
//         awaitingLocation = false;
//         tempBudget = null;
//         return true;
//     }

//     if(fuzzilyCheckKeywords(message,hospitalKeywords)){
//         if(fuzzilyCheckKeywords(message, ["low","cheap","govt"])) tempBudget="low";
//         else if(fuzzilyCheckKeywords(message, ["medium","normal"])) tempBudget="medium";
//         else if(fuzzilyCheckKeywords(message, ["high","expensive"])) tempBudget="high";

//         appendMessage("Please type your location so I can suggest nearby hospitals.", "bot");
//         awaitingLocation = true;
//         return true;
//     }
//     return false;
// }

// // --- AI chat ---
// async function fetchChatResponse(requestBody){
//     try{
//         const res = await fetch("http://localhost:3000/api/chat",{
//             method:"POST",
//             headers:{"Content-Type":"application/json"},
//             body:JSON.stringify(requestBody)
//         });
//         const data = await res.json();
//         return data.reply;
//     } catch(err){
//         console.error(err);
//         return '⚠️ AI service unavailable.';
//     }
// }

// // --- Send message ---
// async function sendMessage(){
//     const message = userInput.value.trim();
//     if(!message) return;
//     appendMessage(message,"user");
//     userInput.value="";

//     if(checkEmergency(message)){
//         appendMessage("🚨 **EMERGENCY DETECTED!** Call **108** immediately. Listing nearby hospitals...", "bot");
//         await checkHospitalRequest("hospital nearby");
//         return;
//     }

//     const handled = await checkHospitalRequest(message);
//     if(handled) return;

//     appendMessage("", "bot", true);
//     const reply = await fetchChatResponse({message});
//     removeThinkingMessage();
//     appendMessage(reply,"bot");
// }

// // --- File upload ---
// fileInput.addEventListener("change", async e=>{
//     const file = e.target.files[0];
//     if(!file) return;
//     appendMessage(`📎 Received report: ${file.name}`,"user");
//     appendMessage("", "bot", true);

//     const formData = new FormData(); formData.append("report", file);
//     try{
//         const res = await fetch("http://localhost:3000/api/upload", {method:"POST", body:formData});
//         if(!res.ok){
//             const errData = await res.json();
//             removeThinkingMessage();
//             appendMessage(errData.error || "⚠️ Failed to upload file.", "bot");
//             return;
//         }
//         const data = await res.json();
//         removeThinkingMessage();
//         appendMessage(data.message,"bot");
//         if(data.fileText){
//             appendMessage("", "bot", true);
//             const prompt = "Analyze this medical report and summarize key findings and recommendations.";
//             const reply = await fetchChatResponse({message:prompt,fileText:data.fileText});
//             removeThinkingMessage();
//             appendMessage(reply,"bot");
//         }
//     } catch(err){
//         removeThinkingMessage();
//         appendMessage("⚠️ Network error during file upload.","bot");
//         console.error(err);
//     }
// });

// // --- Welcome ---
// window.onload = ()=>{
//     appendMessage("Hello! I'm your CardioCare Assistant. I can help with heart health queries, find nearby hospitals, or analyze reports.","bot");
// };

// // --- Events ---
// sendBtn.addEventListener("click",sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();});





// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let currentSpeech = null;
// let awaitingLocation = false;
// let tempBudget = null;

// // 🧩 Append chat message
// function appendMessage(message, sender = "bot", isThinking = false) {
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");

//   if (isThinking) {
//     wrapper.classList.add("thinking-message", "justify-start");
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900 font-medium">Thinking...</div>
//     `;
//   } else if (sender === "bot") {
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[90%]">
//         <div class="bg-gray-100 p-3 rounded-lg rounded-bl-none text-gray-900 leading-relaxed">${message}</div>
//         <button onclick="toggleSpeak(this, \`${message.replaceAll('`', '\\`')}\`)" 
//           class="text-xs text-gray-500 hover:text-red-600 w-fit">🔊</button>
//       </div>
//     `;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//       </div>
//     `;
//   }

//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// function removeThinkingMessage() {
//   const last = chatMain.querySelector(".thinking-message:last-child");
//   if (last) last.remove();
// }

// // 🔊 Text-to-Speech
// function toggleSpeak(btn, text) {
//   if (currentSpeech) {
//     window.speechSynthesis.cancel();
//     currentSpeech = null;
//     btn.innerText = "🔊";
//   } else {
//     currentSpeech = new SpeechSynthesisUtterance(text);
//     currentSpeech.lang = "en-IN";
//     currentSpeech.rate = 1;
//     currentSpeech.pitch = 1;
//     window.speechSynthesis.speak(currentSpeech);
//     btn.innerText = "⏹️";
//     currentSpeech.onend = () => {
//       currentSpeech = null;
//       btn.innerText = "🔊";
//     };
//   }
// }

// // 🩺 Fuzzy keyword check
// function fuzzilyCheckKeywords(text, keywords) {
//   const tokens = text.toLowerCase().split(/\s+/);
//   return keywords.some(keyword =>
//     tokens.some(token => keyword.toLowerCase().includes(token.slice(0, 3)))
//   );
// }

// function checkEmergency(text) {
//   const keywords = ["emergency", "chest pain", "heart attack", "ambulance", "108"];
//   return fuzzilyCheckKeywords(text, keywords);
// }

// // 🌍 Fetch hospitals (fuzzy match)
// async function getHospitals(location, budget = null) {
//   let url = `http://localhost:3000/api/hospitals?location=${encodeURIComponent(location)}&fuzzy=true`;
//   if (budget) url += `&budget=${budget}`;
//   try {
//     const res = await fetch(url);
//     const data = await res.json();
//     return data.hospitals || [];
//   } catch (e) {
//     console.error(e);
//     return [];
//   }
// }

// // 🏥 Display hospitals (tabular layout)
// function displayHospitals(hospitals, budgetText = "") {
//   if (hospitals.length === 0) {
//     appendMessage("❌ No hospitals found for your location or filters.", "bot");
//     return;
//   }

//   let msg = `
//     <div class="overflow-x-auto my-3">
//       <table class="min-w-full border border-gray-300 rounded-lg text-sm text-gray-800 shadow-md">
//         <thead class="bg-red-600 text-white text-left">
//           <tr>
//             <th class="p-3 border">🏥 Hospital</th>
//             <th class="p-3 border">🏷️ Type / Cost</th>
//             <th class="p-3 border text-center">📍 Distance</th>
//             <th class="p-3 border text-center">📞 Contact</th>
//           </tr>
//         </thead>
//         <tbody>
//   `;

//   hospitals.forEach((h, i) => {
//     msg += `
//       <tr class="${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100 transition">
//         <td class="p-3 border font-semibold text-red-700">
//           ${h.name}<br>
//           <a href="${h.mapLink}" target="_blank" class="text-blue-500 hover:underline text-xs">🗺️ Open in Google Maps</a>
//         </td>
//         <td class="p-3 border text-center">${h.type}<br><span class="text-xs text-gray-500">${h.cost}</span></td>
//         <td class="p-3 border text-center">${h.distance} km</td>
//         <td class="p-3 border text-center">
//           <a href="tel:${h.phone}" class="block text-blue-500 hover:underline">📞 ${h.phone}</a>
//           <a href="mailto:${h.email}" class="block text-gray-500 hover:underline text-xs">✉️ ${h.email}</a>
//         </td>
//       </tr>
//     `;
//   });

//   msg += `
//         </tbody>
//       </table>
//     </div>
//   `;

//   appendMessage(`Here are the nearby hospitals ${budgetText}: ${msg}`, "bot");
// }

// // 🧠 Handle hospital request
// async function checkHospitalRequest(message) {
//   const hospitalKeywords = ["hospital", "nearby", "clinic", "ambulance", "heart center", "specialist"];

//   if (awaitingLocation) {
//     const location = message.trim();
//     appendMessage("", "bot", true);
//     await new Promise(r => setTimeout(r, 400));
//     const hospitals = await getHospitals(location, tempBudget);
//     removeThinkingMessage();
//     displayHospitals(hospitals, tempBudget ? `(budget: ${tempBudget})` : "");
//     awaitingLocation = false;
//     tempBudget = null;
//     return true;
//   }

//   if (fuzzilyCheckKeywords(message, hospitalKeywords)) {
//     if (fuzzilyCheckKeywords(message, ["low", "cheap", "govt"])) tempBudget = "low";
//     else if (fuzzilyCheckKeywords(message, ["medium", "normal"])) tempBudget = "medium";
//     else if (fuzzilyCheckKeywords(message, ["high", "expensive"])) tempBudget = "high";

//     appendMessage("Please type your area name or location so I can show nearby hospitals 🗺️", "bot");
//     awaitingLocation = true;
//     return true;
//   }

//   return false;
// }

// // 💬 AI Chat
// async function fetchChatResponse(requestBody) {
//   try {
//     const res = await fetch("http://localhost:3000/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(requestBody)
//     });
//     const data = await res.json();
//     return data.reply;
//   } catch (err) {
//     console.error(err);
//     return "⚠️ AI service unavailable. Try again.";
//   }
// }

// // ✉️ Send message
// async function sendMessage() {
//   const message = userInput.value.trim();
//   if (!message) return;
//   appendMessage(message, "user");
//   userInput.value = "";

//   if (checkEmergency(message)) {
//     appendMessage("🚨 Emergency detected! Call **108** immediately. Listing nearby hospitals...", "bot");
//     await checkHospitalRequest("hospital nearby");
//     return;
//   }

//   const handled = await checkHospitalRequest(message);
//   if (handled) return;

//   appendMessage("", "bot", true);
//   const reply = await fetchChatResponse({ message });
//   removeThinkingMessage();
//   appendMessage(reply, "bot");
// }

// // 📁 File upload
// fileInput.addEventListener("change", async e => {
//   const file = e.target.files[0];
//   if (!file) return;
//   appendMessage(`📎 Uploaded report: ${file.name}`, "user");
//   appendMessage("", "bot", true);

//   const formData = new FormData();
//   formData.append("report", file);

//   try {
//     const res = await fetch("http://localhost:3000/api/upload", { method: "POST", body: formData });
//     const data = await res.json();
//     removeThinkingMessage();

//     if (data.error) {
//       appendMessage(data.error, "bot");
//     } else {
//       appendMessage(data.message, "bot");
//       if (data.fileText) {
//         appendMessage("", "bot", true);
//         const reply = await fetchChatResponse({
//           message: "Summarize this medical report and provide health advice.",
//           fileText: data.fileText
//         });
//         removeThinkingMessage();
//         appendMessage(reply, "bot");
//       }
//     }
//   } catch (err) {
//     removeThinkingMessage();
//     appendMessage("⚠️ Network error during file upload.", "bot");
//     console.error(err);
//   }
// });

// // 👋 Welcome
// window.onload = () => {
//   appendMessage("👋 Hi! I'm your **CardioCare Assistant**. I can find nearby hospitals, analyze reports, and answer health questions.", "bot");
// };

// // 🖱️ Events
// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e => {
//   if (e.key === "Enter") sendMessage();
// });
// works




// // bot.js
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let currentSpeech = null;
// let awaitingLocation = false;
// let tempBudget = null;

// // small util: sanitize phone for tel: links
// function normalizePhone(s) {
//   if (!s) return '';
//   // keep + and digits
//   return s.replace(/[^\d+]/g, '');
// }

// function appendMessage(messageHTML, sender = "bot", isThinking = false) {
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in", "px-2");

//   if (isThinking) {
//     wrapper.classList.add("thinking-message", "justify-start");
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900 font-medium">Thinking...</div>
//     `;
//   } else if (sender === "bot") {
//     // messageHTML expected as trusted sanitized HTML string created by our code
//     wrapper.classList.add("justify-start");
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-pink-500 shrink-0 flex items-center justify-center text-white font-bold">💓</div>
//       <div class="flex flex-col space-y-1 max-w-[88%]">
//         <div class="bg-white p-3 rounded-lg rounded-bl-none text-gray-900 leading-relaxed shadow-sm">${messageHTML}</div>
//         <div class="flex gap-2">
//           <button class="text-xs text-gray-500 hover:text-red-600" onclick="toggleSpeak(this, \`${escapeForJsPlainText(messageHTML)}\`)">🔊 Speak</button>
//         </div>
//       </div>
//     `;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${escapeHtml(messageHTML)}</div>
//       </div>
//     `;
//   }

//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// function removeThinkingMessage() {
//   const last = chatMain.querySelector(".thinking-message:last-child");
//   if (last) last.remove();
// }

// // TTS
// function toggleSpeak(btn, text) {
//   // strip HTML for voice
//   const tmp = document.createElement('div');
//   tmp.innerHTML = text;
//   const plain = tmp.innerText || tmp.textContent || '';
//   if (currentSpeech) {
//     window.speechSynthesis.cancel();
//     currentSpeech = null;
//     btn.innerText = "🔊 Speak";
//   } else {
//     currentSpeech = new SpeechSynthesisUtterance(plain);
//     currentSpeech.lang = "en-IN";
//     currentSpeech.rate = 1;
//     currentSpeech.pitch = 1;
//     window.speechSynthesis.speak(currentSpeech);
//     btn.innerText = "⏹️ Stop";
//     currentSpeech.onend = () => {
//       currentSpeech = null;
//       btn.innerText = "🔊 Speak";
//     };
//   }
// }

// // small escaping helpers
// function escapeHtml(unsafe) {
//   if (!unsafe) return '';
//   return unsafe
//     .replaceAll("&", "&amp;")
//     .replaceAll("<", "&lt;")
//     .replaceAll(">", "&gt;")
//     .replaceAll('"', "&quot;")
//     .replaceAll("'", "&#039;");
// }
// function escapeForJsPlainText(html) {
//   // return plain text, escaped for use inside JS string
//   const tmp = document.createElement('div');
//   tmp.innerHTML = html;
//   const text = tmp.innerText || tmp.textContent || '';
//   return text.replaceAll('`', '\\`').replaceAll('\\', '\\\\').replaceAll('\n','\\n').replaceAll('\r','');
// }

// // fuzzy detection for keywords
// function fuzzilyCheckKeywords(text, keywords) {
//   const t = text.toLowerCase();
//   return keywords.some(k => k.split(/\s+/).every(token => t.includes(token.slice(0, Math.max(1, Math.min(6, token.length))))));
// }

// function checkEmergency(text) {
//   const keywords = ["emergency", "chest pain", "heart attack", "ambulance", "108", "call 108"];
//   return fuzzilyCheckKeywords(text, keywords);
// }

// // fetch hospitals from server
// async function getHospitalsFromServer(location, budget = null) {
//   const params = new URLSearchParams();
//   params.set('location', location);
//   if (budget) params.set('budget', budget);
//   // prefer AI results if server has Gemini key
//   params.set('useAI', 'auto');
//   try {
//     const res = await fetch(`/api/hospitals?${params.toString()}`);
//     return res.json();
//   } catch (e) {
//     console.error('Network error fetching hospitals', e);
//     return { error: 'Network error' };
//   }
// }

// // render table markup for hospitals array
// function renderHospitalsTable(hospitals) {
//   if (!hospitals || hospitals.length === 0) {
//     return `<div>❌ No hospitals found for your location or filters.</div>`;
//   }

//   let rows = hospitals.map((h, i) => {
//     const phoneTel = normalizePhone(h.phone || '');
//     const phoneHTML = phoneTel ? `<a href="tel:${phoneTel}" class="block text-blue-600 hover:underline">📞 ${escapeHtml(h.phone)}</a>` : '';
//     const emailHTML = h.email ? `<a href="mailto:${escapeHtml(h.email)}" class="block text-gray-600 hover:underline text-xs">✉️ ${escapeHtml(h.email)}</a>` : '';
//     const websiteHTML = h.website ? `<a href="${escapeHtml(h.website)}" target="_blank" class="block text-xs hover:underline">🔗 Website</a>` : '';
//     const mapLink = h.mapLink || `https://www.google.com/maps/search/${encodeURIComponent(h.name + ' ' + (h.address || ''))}`;
//     return `
//       <tr class="${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100">
//         <td class="p-3 border font-semibold text-red-700">
//           ${escapeHtml(h.name)}<br>
//           <div class="text-xs text-gray-600">${escapeHtml(h.type || '')} · ${escapeHtml(h.cost || '')}</div>
//           <a href="${mapLink}" target="_blank" class="text-blue-600 hover:underline text-xs">🗺️ View on map</a>
//           <div class="text-xs text-gray-500 mt-1">${escapeHtml(h.address || '')}</div>
//         </td>
//         <td class="p-3 border text-center">${h.distance_km ? `${h.distance_km} km` : '-'}</td>
//         <td class="p-3 border text-center">${phoneHTML}${emailHTML}${websiteHTML}</td>
//       </tr>
//     `;
//   }).join('');

//   return `
//   <div class="overflow-x-auto my-3">
//     <table class="min-w-full border border-gray-200 rounded-lg text-sm text-gray-800 shadow-sm">
//       <thead class="bg-red-600 text-white text-left">
//         <tr>
//           <th class="p-3 border">🏥 Hospital</th>
//           <th class="p-3 border text-center">📍 Distance</th>
//           <th class="p-3 border text-center">📞 Contact</th>
//         </tr>
//       </thead>
//       <tbody>
//         ${rows}
//       </tbody>
//     </table>
//   </div>
//   `;
// }

// // conversation flow for hospitals
// async function handleHospitalFlow(message) {
//   const hospitalKeywords = ["hospital", "nearby", "clinic", "ambulance", "heart center", "specialist", "cardiac"];
//   // If we were waiting for location input
//   if (awaitingLocation) {
//     const location = message.trim();
//     appendMessage(`<div>🔎 Searching for hospitals near <strong>${escapeHtml(location)}</strong>...</div>`, "bot", true);
//     await delay(300); // tiny UX pause
//     const data = await getHospitalsFromServer(location, tempBudget);
//     removeThinkingMessage();
//     if (data.error) {
//       appendMessage(`⚠️ ${escapeHtml(data.error)}`, "bot");
//     } else if (data.message && !data.hospitals) {
//       appendMessage(escapeHtml(data.message), "bot");
//     } else {
//       const out = renderHospitalsTable(data.hospitals);
//       appendMessage(`<div>Here are hospitals near <strong>${escapeHtml(location)}</strong>:</div>${out}`, "bot");
//     }
//     awaitingLocation = false;
//     tempBudget = null;
//     return true;
//   }

//   // if message asks for hospitals
//   if (fuzzilyCheckKeywords(message, hospitalKeywords)) {
//     // detect budgets
//     if (fuzzilyCheckKeywords(message, ["low", "cheap", "govt", "government"])) tempBudget = 'low';
//     else if (fuzzilyCheckKeywords(message, ["medium", "normal"])) tempBudget = 'medium';
//     else if (fuzzilyCheckKeywords(message, ["high", "expensive"])) tempBudget = 'high';
//     appendMessage('Please type your area name or location so I can show nearby hospitals 🗺️', 'bot');
//     awaitingLocation = true;
//     return true;
//   }
//   return false;
// }

// // small delay util
// function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// // AI chat call to server
// async function fetchChatResponse(requestBody) {
//   try {
//     const res = await fetch('/api/chat', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(requestBody)
//     });
//     const data = await res.json();
//     return data.reply || '⚠️ No reply from server.';
//   } catch (err) {
//     console.error('AI service error', err);
//     return '⚠️ AI service unavailable. Try again later.';
//   }
// }

// // send message event
// async function sendMessage() {
//   const message = userInput.value.trim();
//   if (!message) return;
//   // show user message
//   appendMessage(escapeHtml(message), 'user');
//   userInput.value = '';

//   if (checkEmergency(message)) {
//     appendMessage('🚨 Emergency detected! Call <strong>108</strong> immediately. Please type your area name to list nearby hospitals.', 'bot');
//     // set awaiting location so next input will query hospitals
//     awaitingLocation = true;
//     return;
//   }

//   // if hospital flow detected
//   const handled = await handleHospitalFlow(message);
//   if (handled) return;

//   // otherwise forward to AI chat endpoint
//   appendMessage('', 'bot', true);
//   const reply = await fetchChatResponse({ message });
//   removeThinkingMessage();
//   // reply may be HTML or plain text (if Gemini produced JSON, we still show text)
//   // Basic sanitization: wrap as text except if reply includes a table-like HTML we trust
//   let sanitized = escapeHtml(reply).replace(/\n/g, '<br>');
//   // if reply looks like it's HTML (contains <table> or <a>), trust it (we produced it ourselves normally)
//   if (/</.test(reply) && (reply.includes('<table') || reply.includes('<a') || reply.includes('https://'))) {
//     sanitized = reply;
//   }
//   appendMessage(sanitized, 'bot');
// }

// // file upload handling
// fileInput.addEventListener('change', async e => {
//   const file = e.target.files[0];
//   if (!file) return;
//   appendMessage(escapeHtml(`📎 Uploaded report: ${file.name}`), 'user');
//   appendMessage('', 'bot', true);

//   const formData = new FormData();
//   formData.append('report', file);

//   try {
//     const res = await fetch('/api/upload', { method: 'POST', body: formData });
//     const data = await res.json();
//     removeThinkingMessage();
//     if (data.error) {
//       appendMessage(escapeHtml(data.error), 'bot');
//     } else {
//       appendMessage(escapeHtml(data.message), 'bot');
//       if (data.fileText) {
//         appendMessage('', 'bot', true);
//         const reply = await fetchChatResponse({
//           message: 'Summarize this medical report and provide health advice.',
//           fileText: data.fileText
//         });
//         removeThinkingMessage();
//         appendMessage(escapeHtml(reply).replace(/\n/g,'<br>'), 'bot');
//       }
//     }
//   } catch (err) {
//     removeThinkingMessage();
//     appendMessage('⚠️ Network error during file upload.', 'bot');
//     console.error(err);
//   } finally {
//     fileInput.value = '';
//   }
// });

// // welcome
// window.onload = () => {
//   appendMessage("👋 Hi! I'm your <strong>CardioCare Assistant</strong>. I can find nearby hospitals, analyze reports, and answer health questions. Try: “nearby hospitals” or upload a medical report.", "bot");
// };

// sendBtn.addEventListener('click', sendMessage);
// userInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });














// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let currentSpeech = null;

// function appendMessage(message, sender = "bot", isThinking = false) {
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");

//   if (isThinking) {
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="bg-gray-200 p-3 rounded-lg text-gray-900 font-medium">Thinking...</div>`;
//   } else if (sender === "bot") {
//     // auto-prettify tables
//     let content = message;
//     if (content.includes("<table")) {
//       content = `
//       <div class="overflow-x-auto my-2 shadow-md rounded-xl border border-gray-200">
//         ${content.replace(
//           /<table/g,
//           `<table class='min-w-full border-collapse rounded-lg overflow-hidden text-sm'`
//         )}
//       </div>`;
//     }

//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[90%]">
//         <div class="bg-gray-100 p-3 rounded-lg text-gray-900 leading-relaxed">${content}</div>
//         <button onclick="toggleSpeak(this, \`${message
//           .replaceAll("`", "\\`")
//           .replaceAll("\n", " ")}\`)" class="text-xs text-gray-500 hover:text-red-600 w-fit">🔊</button>
//       </div>`;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg text-white">${message}</div>
//       </div>`;
//   }

//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// function toggleSpeak(btn, text) {
//   if (currentSpeech) {
//     window.speechSynthesis.cancel();
//     currentSpeech = null;
//     btn.innerText = "🔊";
//   } else {
//     currentSpeech = new SpeechSynthesisUtterance(text);
//     currentSpeech.lang = "en-IN";
//     currentSpeech.rate = 1;
//     window.speechSynthesis.speak(currentSpeech);
//     btn.innerText = "⏹️";
//     currentSpeech.onend = () => (btn.innerText = "🔊");
//   }
// }

// async function sendMessage() {
//   const message = userInput.value.trim();
//   if (!message) return;
//   appendMessage(message, "user");
//   userInput.value = "";
//   appendMessage("", "bot", true);

//   try {
//     const res = await fetch("http://localhost:3000/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message }),
//     });
//     const data = await res.json();
//     removeThinkingMessage();
//     appendMessage(data.reply, "bot");
//   } catch (err) {
//     removeThinkingMessage();
//     appendMessage("⚠️ Server not reachable.", "bot");
//   }
// }

// function removeThinkingMessage() {
//   const thinking = [...chatMain.children].find(el =>
//     el.textContent.includes("Thinking...")
//   );
//   if (thinking) thinking.remove();
// }

// fileInput.addEventListener("change", async e => {
//   const file = e.target.files[0];
//   if (!file) return;
//   appendMessage(`📎 Uploaded report: ${file.name}`, "user");
//   appendMessage("", "bot", true);

//   const formData = new FormData();
//   formData.append("report", file);

//   try {
//     const res = await fetch("http://localhost:3000/api/upload", { method: "POST", body: formData });
//     const data = await res.json();
//     removeThinkingMessage();

//     if (data.error) appendMessage(data.error, "bot");
//     else {
//       appendMessage(data.message, "bot");
//       if (data.fileText) {
//         appendMessage("", "bot", true);
//         const replyRes = await fetch("http://localhost:3000/api/chat", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             message: "Summarize this medical report and give health advice.",
//             fileText: data.fileText,
//           }),
//         });
//         const replyData = await replyRes.json();
//         removeThinkingMessage();
//         appendMessage(replyData.reply, "bot");
//       }
//     }
//   } catch (err) {
//     removeThinkingMessage();
//     appendMessage("⚠️ File upload failed.", "bot");
//   }
// });

// window.onload = () => {
//   appendMessage("👋 Hi! I'm your CardioCare Assistant — how can I help you today?", "bot");
// };

// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e => e.key === "Enter" && sendMessage());






















//working 1234
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let speakingUtterance = null;

// // Append messages
// function appendMessage(message, sender="bot", html=false){
//     const wrapper = document.createElement("div");
//     wrapper.classList.add("flex","items-end","gap-2","animate-fade-in");
//     if(sender==="bot"){
//         wrapper.innerHTML = `<div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//         <div class="flex flex-col space-y-1 max-w-[80%]">
//             <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${html ? message : message.replace(/\n/g,"<br>")}</div>
//             <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//         </div>`;
//     } else {
//         wrapper.classList.add("justify-end");
//         wrapper.innerHTML = `<div class="flex flex-col space-y-1 max-w-[80%] items-end">
//             <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//         </div>`;
//     }
//     chatMain.appendChild(wrapper);
//     chatMain.scrollTop = chatMain.scrollHeight;
// }

// // Toggle TTS
// function toggleSpeak(button){
//     const text = button.previousElementSibling.innerText;
//     if(speakingUtterance && window.speechSynthesis.speaking){
//         window.speechSynthesis.cancel();
//         speakingUtterance = null;
//         return;
//     }
//     speakingUtterance = new SpeechSynthesisUtterance(text);
//     speakingUtterance.lang = "en-IN"; speakingUtterance.rate=1; speakingUtterance.pitch=1;
//     window.speechSynthesis.speak(speakingUtterance);
// }

// // Emergency detection
// function checkEmergency(text){
//     const keywords = ["emergency","chest pain","heart attack","pain in chest"];
//     return keywords.some(k => text.toLowerCase().includes(k));
// }

// // Send message
// async function sendMessage(){
//     const message = userInput.value.trim(); 
//     if(!message) return;
//     appendMessage(message,"user");
//     userInput.value = "";

//     if(checkEmergency(message)){
//         const msg = "🚨 Emergency detected! Call 108 immediately.";
//         appendMessage(msg,"bot"); return;
//     }

//     appendMessage("Thinking...","bot");
//     try{
//         const res = await fetch("http://localhost:3000/api/chat",{
//             method:"POST", headers:{"Content-Type":"application/json"},
//             body:JSON.stringify({message})
//         });
//         const data = await res.json();
//         chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//         if(data.html){
//             appendMessage(data.reply,"bot",true);
//         } else {
//             appendMessage(data.reply,"bot");
//         }
//     } catch(err){
//         chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//         appendMessage("⚠️ AI service unavailable.","bot");
//         console.error(err);
//     }
// }

// // File upload
// fileInput.addEventListener("change", async e=>{
//     const file = e.target.files[0]; if(!file) return;
//     appendMessage(`📎 Received report: ${file.name}`,"bot");
//     const formData = new FormData(); formData.append("report", file);
//     try{
//         const res = await fetch("http://localhost:3000/api/upload",{method:"POST", body:formData});
//         const data = await res.json();
//         appendMessage(data.message,"bot");
//     } catch(err){
//         appendMessage("⚠️ Failed to upload file.","bot");
//         console.error(err);
//     }
// });

// // Event listeners
// sendBtn.addEventListener("click",sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();}); 














// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let speakingUtterance = null;

// // Append messages
// function appendMessage(message, sender = "bot", html = false) {
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");

//   if (sender === "bot") {
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[80%]">
//         <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">
//           ${html ? message : message.replace(/\n/g, "<br>")}
//         </div>
//         <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//       </div>`;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//       </div>`;
//   }

//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// // Toggle text-to-speech
// function toggleSpeak(button) {
//   const text = button.previousElementSibling.innerText;
//   if (speakingUtterance && window.speechSynthesis.speaking) {
//     window.speechSynthesis.cancel();
//     speakingUtterance = null;
//     return;
//   }
//   speakingUtterance = new SpeechSynthesisUtterance(text);
//   speakingUtterance.lang = "en-IN";
//   speakingUtterance.rate = 1;
//   speakingUtterance.pitch = 1;
//   window.speechSynthesis.speak(speakingUtterance);
// }

// // Detect emergencies
// function checkEmergency(text) {
//   const keywords = ["emergency", "chest pain", "heart attack", "pain in chest"];
//   return keywords.some((k) => text.toLowerCase().includes(k));
// }

// // Send message
// async function sendMessage() {
//   const message = userInput.value.trim();
//   if (!message) return;

//   appendMessage(message, "user");
//   userInput.value = "";

//   if (checkEmergency(message)) {
//     appendMessage("🚨 Emergency detected! Call 108 immediately.", "bot");
//     return;
//   }

//   appendMessage("Thinking...", "bot");

//   try {
//     const res = await fetch("http://localhost:3000/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message }),
//     });

//     const data = await res.json();
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();

//     if (data.html) appendMessage(data.reply, "bot", true);
//     else appendMessage(data.reply, "bot");
//   } catch (err) {
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//     appendMessage("⚠️ AI service unavailable.", "bot");
//     console.error(err);
//   }
// }

// // File upload — allows unlimited uploads
// fileInput.addEventListener("change", async (e) => {
//   const file = e.target.files[0];
//   if (!file) return;

//   appendMessage(`📎 Received report: ${file.name}`, "bot");

//   const formData = new FormData();
//   formData.append("report", file);

//   try {
//     const res = await fetch("http://localhost:3000/api/upload", {
//       method: "POST",
//       body: formData,
//     });

//     const data = await res.json();
//     appendMessage(data.message, "bot");

//     // Allow re-upload immediately (like WhatsApp)
//     e.target.value = "";
//   } catch (err) {
//     appendMessage("⚠️ Failed to upload file.", "bot");
//     console.error(err);
//   }
// });

// // Event listeners
// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", (e) => {
//   if (e.key === "Enter") sendMessage();
// });






// // chatbot/bot.js
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let speakingUtterance = null;

// function appendMessage(message, sender = "bot", html = false) {
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");

//   if (sender === "bot") {
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[80%]">
//         <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">
//           ${html ? message : message.replace(/\n/g, "<br>")}
//         </div>
//         <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//       </div>`;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//       </div>`;
//   }

//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// function toggleSpeak(button) {
//   const text = button.previousElementSibling.innerText;
//   if (speakingUtterance && window.speechSynthesis.speaking) {
//     window.speechSynthesis.cancel();
//     speakingUtterance = null;
//     return;
//   }
//   speakingUtterance = new SpeechSynthesisUtterance(text);
//   speakingUtterance.lang = "en-IN";
//   speakingUtterance.rate = 1;
//   speakingUtterance.pitch = 1;
//   window.speechSynthesis.speak(speakingUtterance);
// }

// function checkEmergency(text) {
//   const keywords = ["emergency", "chest pain", "heart attack", "pain in chest"];
//   return keywords.some(k => text.toLowerCase().includes(k));
// }

// async function sendMessage() {
//   const message = userInput.value.trim();
//   if (!message) return;
//   appendMessage(message, "user");
//   userInput.value = "";

//   if (checkEmergency(message)) {
//     appendMessage("🚨 Emergency detected! Please call emergency services immediately.", "bot");
//     return;
//   }

//   appendMessage("Thinking...", "bot");
//   try {
//     const res = await fetch("/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message }),
//     });
//     const data = await res.json();
//     document.querySelectorAll(".flex.items-end.animate-fade-in").at(-1).remove();
//     appendMessage(data.reply || "⚠️ No reply received.", "bot");
//   } catch (err) {
//     console.error(err);
//     document.querySelectorAll(".flex.items-end.animate-fade-in").at(-1).remove();
//     appendMessage("⚠️ AI service unavailable.", "bot");
//   }
// }

// fileInput.addEventListener("change", async e => {
//   const file = e.target.files[0];
//   if (!file) return;
//   appendMessage(`📎 Received report: ${file.name}`, "bot");

//   const formData = new FormData();
//   formData.append("file", file);

//   try {
//     const res = await fetch("/upload", { method: "POST", body: formData });
//     const data = await res.json();
//     appendMessage(data.message || "✅ Report uploaded successfully!", "bot");
//   } catch (err) {
//     console.error(err);
//     appendMessage("⚠️ Failed to upload report.", "bot");
//   }

//   e.target.value = ""; // allow next upload (like WhatsApp)
// });

// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e => { if (e.key === "Enter") sendMessage(); });

// window.addEventListener("load", () => {
//   appendMessage("👋 Hello there! I’m your friendly <b>Cardio Care Assistant</b>. Upload a health report (PDF) or ask anything about heart health — I’ll help explain and suggest safe remedies.", "bot", true);
// });

// chatbot/bot.js
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.getElementById("sendBtn");
// const fileInput = document.getElementById("fileInput");
// const attachBtn = document.getElementById("attachBtn");
// const resetBtn = document.getElementById("resetBtn");

// let speakingUtterance = null;

// function appendMessage(message, sender = "bot", html = false) {
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");
//   if (sender === "bot") {
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[80%]">
//         <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">
//           ${html ? message : message.replace(/\n/g, "<br>")}
//         </div>
//         <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//       </div>`;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//       </div>`;
//   }
//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// function toggleSpeak(button) {
//   const text = button.previousElementSibling.innerText;
//   if (speakingUtterance && window.speechSynthesis.speaking) {
//     window.speechSynthesis.cancel();
//     speakingUtterance = null;
//     return;
//   }
//   speakingUtterance = new SpeechSynthesisUtterance(text);
//   speakingUtterance.lang = "en-IN";
//   speakingUtterance.rate = 1;
//   speakingUtterance.pitch = 1;
//   window.speechSynthesis.speak(speakingUtterance);
// }

// function checkEmergency(text) {
//   const keywords = ["emergency", "chest pain", "heart attack", "pain in chest"];
//   return keywords.some(k => text.toLowerCase().includes(k));
// }

// async function sendMessage() {
//   const message = userInput.value.trim();
//   if (!message) return;
//   appendMessage(message, "user");
//   userInput.value = "";

//   if (checkEmergency(message)) {
//     appendMessage("🚨 Emergency detected! Please call emergency services immediately.", "bot");
//     return;
//   }

//   // add placeholder and keep reference to it
//   appendMessage("Thinking...", "bot");
//   const thinkingNode = chatMain.querySelector(".flex.items-end.animate-fade-in:last-child");

//   try {
//     const res = await fetch("/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message }),
//     });
//     const data = await res.json();
//     // replace Thinking... with reply
//     if (thinkingNode) thinkingNode.remove();
//     appendMessage(data.reply || "⚠️ No reply received.", "bot");
//   } catch (err) {
//     console.error(err);
//     if (thinkingNode) thinkingNode.remove();
//     appendMessage("⚠️ AI service unavailable.", "bot");
//   }
// }

// // Upload handler — sends files[] to backend
// fileInput.addEventListener("change", async e => {
//   const files = Array.from(e.target.files);
//   if (!files.length) return;

//   appendMessage(`📎 Received ${files.length} report(s). Uploading...`, "bot");
//   const formData = new FormData();
//   for (const f of files) formData.append("files", f);

//   try {
//     const res = await fetch("/upload", { method: "POST", body: formData });
//     const data = await res.json();
//     appendMessage(data.message || "✅ Report uploaded successfully!", "bot");
//   } catch (err) {
//     console.error(err);
//     appendMessage("⚠️ Failed to upload report.", "bot");
//   }

//   e.target.value = ""; // allow next upload
// });

// // attach button click -> open file dialog
// attachBtn.addEventListener("click", () => fileInput.click());

// // reset uploaded reports (calls backend)
// resetBtn.addEventListener("click", async () => {
//   try {
//     const res = await fetch("/reset", { method: "POST" });
//     const data = await res.json();
//     appendMessage(data.message || "🔄 Reports cleared.", "bot");
//   } catch (err) {
//     console.error(err);
//     appendMessage("⚠️ Failed to reset reports.", "bot");
//   }
// });

// // send button / Enter key
// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e => { if (e.key === "Enter") sendMessage(); });

// // welcome message
// window.addEventListener("load", () => {
//   appendMessage("👋 Hello there! I’m your friendly <b>Cardio Care Assistant</b>. Upload a health report (PDF) or ask anything about heart health — I’ll help explain and suggest safe remedies.", "bot", true);
// });



// chatbot/bot.js
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.getElementById("sendBtn");
// const attachBtn = document.getElementById("attachBtn");
// const fileInput = document.getElementById("fileInput");
// const resetBtn = document.getElementById("resetBtn");

// let speakingUtterance = null;

// function appendMessage(message, sender = "bot", html = false) {
//   const wrap = document.createElement("div");
//   wrap.classList.add("flex", "items-end", "gap-2", "animate-fade-in");
//   if (sender === "bot") {
//     wrap.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[80%]">
//         <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">
//           ${html ? message : message.replace(/\n/g, "<br>")}
//         </div>
//         <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//       </div>`;
//   } else {
//     wrap.classList.add("justify-end");
//     wrap.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//       </div>`;
//   }
//   chatMain.appendChild(wrap);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// function toggleSpeak(btn) {
//   const text = btn.previousElementSibling.innerText;
//   if (speakingUtterance && window.speechSynthesis.speaking) {
//     window.speechSynthesis.cancel();
//     speakingUtterance = null;
//     return;
//   }
//   speakingUtterance = new SpeechSynthesisUtterance(text);
//   speakingUtterance.lang = "en-IN";
//   speakingUtterance.rate = 1;
//   window.speechSynthesis.speak(speakingUtterance);
// }

// async function sendMessage() {
//   const msg = userInput.value.trim();
//   if (!msg) return;
//   appendMessage(msg, "user");
//   userInput.value = "";

//   appendMessage("Thinking...", "bot");
//   const thinking = chatMain.lastElementChild;

//   try {
//     const res = await fetch("/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message: msg }),
//     });
//     const data = await res.json();
//     if (thinking) thinking.remove();
//     appendMessage(data.reply || "⚠️ No response from AI.", "bot", true);
//   } catch (e) {
//     console.error(e);
//     if (thinking) thinking.remove();
//     appendMessage("⚠️ AI service unavailable.", "bot");
//   }
// }

// fileInput.addEventListener("change", async e => {
//   const files = Array.from(e.target.files);
//   if (!files.length) return;
//   appendMessage(`📎 Received ${files.length} report(s)...`, "bot");
//   const formData = new FormData();
//   for (const f of files) formData.append("files", f);
//   try {
//     const res = await fetch("/upload", { method: "POST", body: formData });
//     const data = await res.json();
//     appendMessage(data.message || "✅ Reports uploaded!", "bot");
//   } catch (err) {
//     console.error(err);
//     appendMessage("⚠️ Failed to upload reports.", "bot");
//   }
//   e.target.value = "";
// });

// attachBtn.addEventListener("click", () => fileInput.click());
// resetBtn.addEventListener("click", async () => {
//   try {
//     const res = await fetch("/reset", { method: "POST" });
//     const data = await res.json();
//     appendMessage(data.message || "🔄 Reports cleared.", "bot");
//   } catch {
//     appendMessage("⚠️ Reset failed.", "bot");
//   }
// });

// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e => { if (e.key === "Enter") sendMessage(); });

// window.addEventListener("load", () => {
//   appendMessage("👋 Hello there! I’m your friendly <b>Cardio Care Assistant</b>. You can upload a health report (PDF) or ask me anything about heart health — I’ll explain clearly and help you find trusted hospitals, remedies, or diet plans.", "bot", true);
// });


// chatbot/bot.js
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.getElementById("sendBtn");
// const attachBtn = document.getElementById("attachBtn");
// const fileInput = document.getElementById("fileInput");
// const resetBtn = document.getElementById("resetBtn");

// function appendMessage(text, sender = "bot", html = false) {
//   const msgDiv = document.createElement("div");
//   msgDiv.classList.add("bubble", "flex", "gap-2");
//   msgDiv.innerHTML =
//     sender === "user"
//       ? `<div class="ml-auto bg-red-600 text-white px-4 py-2 rounded-2xl max-w-[80%]">${text}</div>`
//       : `<div class="bg-gray-200 text-gray-900 px-4 py-2 rounded-2xl max-w-[80%] whitespace-pre-line">${html ? text : text.replace(/\n/g, "<br>")}</div>`;
//   chatMain.appendChild(msgDiv);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// async function sendMessage() {
//   const msg = userInput.value.trim();
//   if (!msg) return;
//   appendMessage(msg, "user");
//   userInput.value = "";
//   appendMessage("💭 Thinking...", "bot");
//   const loader = chatMain.lastElementChild;

//   try {
//     const res = await fetch("/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message: msg }),
//     });
//     const data = await res.json();
//     loader.remove();
//     appendMessage(data.reply || "⚠️ No response.", "bot", true);
//   } catch (e) {
//     loader.remove();
//     appendMessage("⚠️ Connection error.", "bot");
//   }
// }

// fileInput.addEventListener("change", async e => {
//   const files = e.target.files;
//   if (!files.length) return;
//   appendMessage(`📎 Uploading ${files.length} report(s)...`, "bot");
//   const fd = new FormData();
//   for (const f of files) fd.append("files", f);
//   try {
//     const res = await fetch("/upload", { method: "POST", body: fd });
//     const data = await res.json();
//     appendMessage(data.message || "✅ Uploaded successfully!", "bot");
//   } catch {
//     appendMessage("⚠️ Failed to upload.", "bot");
//   }
//   e.target.value = "";
// });

// attachBtn.addEventListener("click", () => fileInput.click());
// resetBtn.addEventListener("click", async () => {
//   await fetch("/reset", { method: "POST" });
//   appendMessage("🧹 All reports cleared.", "bot");
// });
// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", e => e.key === "Enter" && sendMessage());

// window.addEventListener("load", () => {
//   appendMessage(
//     "👋 Hello! I’m your *Cardio Care Assistant*. You can upload your health report (PDF) or just ask me anything — like diet plans, remedies, heart tips, or hospitals near any area (e.g., Kandivali). I’ll reply instantly with clear answers.",
//     "bot",
//     true
//   );
// });



//31-1025
// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let speakingUtterance = null;

// // Append messages
// function appendMessage(message, sender="bot", html=false){
//     const wrapper = document.createElement("div");
//     wrapper.classList.add("flex","items-end","gap-2","animate-fade-in");
//     if(sender==="bot"){
//         wrapper.innerHTML = `<div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//         <div class="flex flex-col space-y-1 max-w-[80%]">
//             <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${html ? message : message.replace(/\n/g,"<br>")}</div>
//             <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//         </div>`;
//     } else {
//         wrapper.classList.add("justify-end");
//         wrapper.innerHTML = `<div class="flex flex-col space-y-1 max-w-[80%] items-end">
//             <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//         </div>`;
//     }
//     chatMain.appendChild(wrapper);
//     chatMain.scrollTop = chatMain.scrollHeight;
// }

// // Toggle TTS
// function toggleSpeak(button){
//     const text = button.previousElementSibling.innerText;
//     if(speakingUtterance && window.speechSynthesis.speaking){
//         window.speechSynthesis.cancel();
//         speakingUtterance = null;
//         return;
//     }
//     speakingUtterance = new SpeechSynthesisUtterance(text);
//     speakingUtterance.lang = "en-IN"; speakingUtterance.rate=1; speakingUtterance.pitch=1;
//     window.speechSynthesis.speak(speakingUtterance);
// }

// // Emergency detection
// function checkEmergency(text){
//     const keywords = ["emergency","chest pain","heart attack","pain in chest"];
//     return keywords.some(k => text.toLowerCase().includes(k));
// }

// // Send message
// async function sendMessage(){
//     const message = userInput.value.trim(); 
//     if(!message) return;
//     appendMessage(message,"user");
//     userInput.value = "";

//     if(checkEmergency(message)){
//         const msg = "🚨 Emergency detected! Call 108 immediately.";
//         appendMessage(msg,"bot"); return;
//     }

//     appendMessage("Thinking...","bot");
//     try{
//         const res = await fetch("http://localhost:3000/api/chat",{
//             method:"POST", headers:{"Content-Type":"application/json"},
//             body:JSON.stringify({message})
//         });
//         const data = await res.json();
//         chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//         if(data.html){
//             appendMessage(data.reply,"bot",true);
//         } else {
//             appendMessage(data.reply,"bot");
//         }
//     } catch(err){
//         chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//         appendMessage("⚠️ AI service unavailable.","bot");
//         console.error(err);
//     }
// }

// // File upload
// fileInput.addEventListener("change", async e=>{
//     const file = e.target.files[0]; if(!file) return;
//     appendMessage(`📎 Received report: ${file.name}`,"bot");
//     const formData = new FormData(); formData.append("report", file);
//     try{
//         const res = await fetch("http://localhost:3000/api/upload",{method:"POST", body:formData});
//         const data = await res.json();
//         appendMessage(data.message,"bot");
//     } catch(err){
//         appendMessage("⚠️ Failed to upload file.","bot");
//         console.error(err);
//     }
// });

// // Event listeners
// sendBtn.addEventListener("click",sendMessage);
// userInput.addEventListener("keypress", e=>{if(e.key==="Enter") sendMessage();}); 




// const chatMain = document.getElementById("chatMain");
// const userInput = document.getElementById("userInput");
// const sendBtn = document.querySelector(".send-btn");
// const fileInput = document.getElementById("fileInput");

// let speakingUtterance = null;

// // Append messages
// function appendMessage(message, sender = "bot", html = false) {
//   const wrapper = document.createElement("div");
//   wrapper.classList.add("flex", "items-end", "gap-2", "animate-fade-in");

//   if (sender === "bot") {
//     wrapper.innerHTML = `
//       <div class="w-8 h-8 rounded-full bg-gray-300 shrink-0"></div>
//       <div class="flex flex-col space-y-1 max-w-[80%]">
//         <div class="bg-gray-200 p-3 rounded-lg rounded-bl-none text-gray-900">${html ? message : message.replace(/\n/g, "<br>")}</div>
//         <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
//       </div>`;
//   } else {
//     wrapper.classList.add("justify-end");
//     wrapper.innerHTML = `
//       <div class="flex flex-col space-y-1 max-w-[80%] items-end">
//         <div class="bg-red-600 p-3 rounded-lg rounded-br-none text-white">${message}</div>
//       </div>`;
//   }

//   chatMain.appendChild(wrapper);
//   chatMain.scrollTop = chatMain.scrollHeight;
// }

// // Toggle text-to-speech
// function toggleSpeak(button) {
//   const text = button.previousElementSibling.innerText;
//   if (speakingUtterance && window.speechSynthesis.speaking) {
//     window.speechSynthesis.cancel();
//     speakingUtterance = null;
//     return;
//   }
//   speakingUtterance = new SpeechSynthesisUtterance(text);
//   speakingUtterance.lang = "en-IN";
//   speakingUtterance.rate = 1;
//   speakingUtterance.pitch = 1;
//   window.speechSynthesis.speak(speakingUtterance);
// }

// // Emergency detection
// function checkEmergency(text) {
//   const keywords = ["emergency", "heart attack", "chest pain", "pain in chest"];
//   return keywords.some((k) => text.toLowerCase().includes(k));
// }

// // Send message
// async function sendMessage() {
//   const message = userInput.value.trim();
//   if (!message) return;
//   appendMessage(message, "user");
//   userInput.value = "";

//   if (checkEmergency(message)) {
//     appendMessage("🚨 Emergency detected! Call 108 immediately.", "bot");
//     return;
//   }

//   appendMessage("Thinking...", "bot");
//   try {
//     const res = await fetch("http://localhost:3000/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message }),
//     });
//     const data = await res.json();
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//     appendMessage(data.reply, "bot", data.html);
//   } catch (err) {
//     chatMain.querySelector(".flex.items-end.animate-fade-in:last-child").remove();
//     appendMessage("⚠️ AI service unavailable.", "bot");
//     console.error(err);
//   }
// }

// // File upload (fixed multiple upload issue)
// fileInput.addEventListener("change", async (e) => {
//   const file = e.target.files[0];
//   if (!file) return;
//   appendMessage(`📎 Received report: ${file.name}`, "bot");

//   const formData = new FormData();
//   formData.append("report", file);

//   try {
//     const res = await fetch("http://localhost:3000/api/upload", {
//       method: "POST",
//       body: formData,
//     });
//     const data = await res.json();
//     appendMessage(data.message, "bot");
//   } catch (err) {
//     appendMessage("⚠️ Failed to upload file.", "bot");
//     console.error(err);
//   }

//   // Reset input to allow re-upload
//   fileInput.value = "";
// });

// // Event listeners
// sendBtn.addEventListener("click", sendMessage);
// userInput.addEventListener("keypress", (e) => {
//   if (e.key === "Enter") sendMessage();
// });


const chatMain = document.getElementById("chatMain");
const userInput = document.getElementById("userInput");
const sendBtn = document.querySelector(".send-btn");
const fileInput = document.getElementById("fileInput");
let speakingUtterance = null;

// Append messages
function appendMessage(msg, sender = "bot", html = false) {
  const wrap = document.createElement("div");
  wrap.classList.add("flex", "items-end", "gap-2", "animate-fade-in");
  if (sender === "bot") {
    wrap.innerHTML = `
      <div class="w-8 h-8 rounded-full bg-gray-300"></div>
      <div class="flex flex-col space-y-1 max-w-[80%]">
        <div class="bg-gray-200 p-3 rounded-lg text-gray-900">${
          html ? msg : msg.replace(/\n/g, "<br>")
        }</div>
        <button onclick="toggleSpeak(this)" class="text-xs text-gray-600 hover:text-red-600">🔊</button>
      </div>`;
  } else {
    wrap.classList.add("justify-end");
    wrap.innerHTML = `
      <div class="flex flex-col max-w-[80%] items-end">
        <div class="bg-red-600 p-3 rounded-lg text-white">${msg}</div>
      </div>`;
  }
  chatMain.appendChild(wrap);
  chatMain.scrollTop = chatMain.scrollHeight;
}

// Text-to-speech
function toggleSpeak(btn) {
  const text = btn.previousElementSibling.innerText;
  if (speakingUtterance && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    speakingUtterance = null;
    return;
  }
  speakingUtterance = new SpeechSynthesisUtterance(text);
  speakingUtterance.lang = "en-IN";
  window.speechSynthesis.speak(speakingUtterance);
}

// Emergency detection
function checkEmergency(txt) {
  const keywords = ["emergency", "heart attack", "chest pain", "pain in chest"];
  return keywords.some((k) => txt.toLowerCase().includes(k));
}

// Send message
async function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;
  appendMessage(msg, "user");
  userInput.value = "";

  if (checkEmergency(msg)) {
    appendMessage("🚨 Emergency detected! Call 108 immediately.", "bot");
    return;
  }

  appendMessage("⏳ Thinking...", "bot");
  try {
    const res = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg }),
    });
    const data = await res.json();
    chatMain.lastChild.remove();
    appendMessage(data.reply, "bot", data.html);
  } catch {
    chatMain.lastChild.remove();
    appendMessage("⚠️ AI service unavailable.", "bot");
  }
}

// Upload report
fileInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  appendMessage(`📎 Uploading ${file.name}...`, "user");

  const formData = new FormData();
  formData.append("report", file);

  appendMessage("⏳ Analyzing report...", "bot");

  try {
    const res = await fetch("http://localhost:3000/api/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    chatMain.lastChild.remove();
    appendMessage(data.analysis, "bot");
  } catch {
    chatMain.lastChild.remove();
    appendMessage("⚠️ Failed to analyze report.", "bot");
  }

  fileInput.value = "";
});

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});
