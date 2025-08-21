var con = document.querySelector("#container")

var love = document.querySelector("i")

con.addEventListener("dblclick", function() {
   love.style.transform = "translate(-50%, -50%) scale(1)";
   love.style.opacity = "0.8"; // make it visible

   
   setTimeout(() => {
      love.style.opacity = "0"; // fade out
   }, 800);

   setTimeout(() => {
      love.style.transform = "translate(-50%, -50%) scale(0)";
   }, 800); // hide after 0.8s
});
