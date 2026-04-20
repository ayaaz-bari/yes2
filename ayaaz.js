function digitalClock() {
let latestTime = new Date()
   const  baseOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12:  true,
};

document.querySelector("#dhaka-time").innerHTML = latestTime.toLocaleTimeString(
"en-US",baseOptions);

document.querySelector("#paris-time").innerHTML = latestTime.toLocaleTimeString(
"en-US",{
...baseOptions,
timeZone: "Europe/Paris"
});

document.querySelector("#dubai-time").innerHTML = latestTime.toLocaleTimeString(
"en-US",{
...baseOptions,
timeZone: "Asia/Dubai"
});

document.querySelector("#madrid-time").innerHTML = latestTime.toLocaleTimeString(
"en-US",{
...baseOptions,
timeZone: "Europe/Madrid"
});
}
digitalClock()
setInterval(digitalClock,1000);
