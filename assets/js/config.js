var vendoIp = "10.0.0.9"; //change accordingly to your vendo ip

//0 means its login by username only, 1 = means if login by username + password
var loginOption = 0; //replace 1 if you want login voucher by username + password

var showPauseTime = true; //true means show and false means hide "Pause time" button.

//Limited use of pause button if true, unlimited if false.
var pausetimeLimiter = false;

//If pausetimelimitReset is true then set how many pause allowed for the users to pause the time.
var pausetimeLimit = 20;

//If pausetimelimitReset is true then set how many (Minutes) before pause time limit reset.
var pausetimeReset = 1;

var rewardPoints = true; //true means show and false means hide "Check Rewards" button.

//If rewardPoints = true then set a minimum reward points required to automatically convert it to voucher code.
var minpts = 10;

//If rewardPoints = true then set the equivalent coin amount of converted reward voucher.
var minptsAmt = 5;

var streamMovie = true; //true means show and false means hide "Watch Movie/IPTV" button.

var headerText = "The best connections wifi machine";

var footerText = 'JuanFi';