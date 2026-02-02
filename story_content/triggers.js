function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6V9NmTdjWgY":
        Script1();
        break;
      case "6Tauwldp7H5":
        Script2();
        break;
      case "5wBwsLWpCmj":
        Script3();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('6M1PmAiyYYO');
const duration = 750;
const easing = 'ease-out';
const id = '5a0XW87TYkr';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6M1PmAiyYYO');
const duration = 750;
const easing = 'ease-out';
const id = '5aGojbemq7N';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('6M1PmAiyYYO');
const duration = 750;
const easing = 'ease-out';
const id = '5a0XW87TYkr';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
