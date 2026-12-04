/*
//////////////////////////////
	INITIAL SETUP
//////////////////////////////
*/
radio_data = {};
save_data = localStorage.getItem("radio_data");
radio_name = "Fungi Radio";
radio_current = 0;
radio_shuffle = false;
menu_open = false;
dev_logs = false;
started = false;
starting = true;
loop_enabled = false;
loop_wait = false;
was_rewinding = false;
customizing_radiolist = false;
radiolist_speed = 0.05;
const radiolist_albums = document.getElementsByClassName("radiolist_album_div");
const delay = ms => new Promise(res => setTimeout(res, ms));
ticker_id = 0;
const current_date = new Date();
event_id = -1;


if (save_data) {
	console.log(`localStorage data found! Loading...`);
	load();
} else {
	console.log(`localStorage data not found! Loading...`);
	dataobj = {
		version: 7,
		controls: {
			extra_controls: false,
			less_controls: false,
			layout: 0,
			controls_separate: true,
			controls_size: 1,
			consoles_visible: 0,
			hyperlink_pause: true
		},
		dev: {
			devlogs: false,
			iframe: false
		},
		radiolist: {
			disabled_radios: [],
			disabled_radios_2k: [],
			secrets_found: [],
			secrets_found_2k: [],
			image_rendering: 0,
			speed: 0,
			display_names: false
		},
		startup: {
			startup_pause: false,
			startup_volume: 100,
			startup_radio: "PLGgeOJev8QMT_4I6NP_BmgSUpQkiTddNf",
			startup_radio_2k: "fungiradio",
			event: true,
			saveprogress_enabled: false,
			saveprogress_index: 0
		},
		extra: {
			bumpers_enabled: true,
		}
	}
	begin_loading();
}

function save() {
	set_start_volume();
	save_data = JSON.stringify(dataobj);
	save_data = window.btoa(save_data);
	localStorage.setItem("radio_data", save_data);
	window.alert("Saved to LocalStorage!");
}

function delete_save() {
	if (window.confirm("Are you sure you want to delete your LocalStorage data?")) {
		localStorage.removeItem("radio_data");
	}
}

function load() {
	save_data = localStorage.getItem("radio_data");
	dataobj = window.atob(save_data);
	dataobj = JSON.parse(dataobj);
	
	if (dataobj.version == 0) { // Update from version 0 to 1
		if (dataobj.devlogs) {
			console.log(`Updating from version 0 to 1`);
		}
		let new_dataobj = {
			version: 1,
			extra_controls: dataobj.extra_controls,
			devlogs: dataobj.devlogs,
			iframe: dataobj.iframe,
			disabled_radios: dataobj.disabled_radios,
			secrets_found: dataobj.secrets_found,
			image_rendering: 0
		}
		
		dataobj = new_dataobj;
	}
	
	if (dataobj.version == 1) { // Update from version 1 to 2
		if (dataobj.devlogs) {
			console.log(`Updating from version 1 to 2`);
		}
		let new_dataobj = {
			version: 2,
			extra_controls: dataobj.extra_controls,
			devlogs: dataobj.devlogs,
			iframe: dataobj.iframe,
			disabled_radios: dataobj.disabled_radios,
			secrets_found: dataobj.secrets_found,
			image_rendering: dataobj.image_rendering,
			speed: 0,
			display_names: false
		}
		
		dataobj = new_dataobj;
	}
	
	if (dataobj.version == 2) { // Update from version 2 to 3
		if (dataobj.devlogs) {
			console.log(`Updating from version 2 to 3`);
		}
		let new_dataobj = {
			version: 3,
			extra_controls: dataobj.extra_controls,
			devlogs: dataobj.devlogs,
			iframe: dataobj.iframe,
			disabled_radios: dataobj.disabled_radios,
			secrets_found: dataobj.secrets_found,
			image_rendering: dataobj.image_rendering,
			speed: dataobj.speed,
			display_names: false,
			startup_pause: false,
			startup_volume: 100,
			startup_radio: 0
		}
		
		dataobj = new_dataobj;
	}
	
	if (dataobj.version == 3) { // Update from version 3 to 4
		if (dataobj.devlogs) {
			console.log(`Updating from version 3 to 4`);
		}
		let new_dataobj = {
			version: 4,
			extra_controls: dataobj.extra_controls,
			devlogs: dataobj.devlogs,
			iframe: dataobj.iframe,
			disabled_radios: [],
			disabled_radios_2k: [],
			secrets_found: dataobj.secrets_found,
			secrets_found_2k: [],
			image_rendering: dataobj.image_rendering,
			speed: dataobj.speed,
			display_names: dataobj.display_names,
			startup_pause: dataobj.startup_pause,
			startup_volume: dataobj.startup_volume,
			startup_radio: "PLGgeOJev8QMT_4I6NP_BmgSUpQkiTddNf",
			startup_radio_2k: "fungiradio"
		}
		
		dataobj = new_dataobj;
	}
	
	if (dataobj.version == 4) { // Update from version 4 to 5
		if (dataobj.devlogs) {
			console.log(`Updating from version 4 to 5`);
		}
		let new_dataobj = {
			version: 5,
			controls: {
				extra_controls: dataobj.extra_controls,
				layout: 0,
				controls_separate: true,
				controls_size: 1,
				consoles_visible: 0
			},
			dev: {
				devlogs: dataobj.devlogs,
				iframe: dataobj.iframe
			},
			radiolist: {
				disabled_radios: dataobj.disabled_radios,
				disabled_radios_2k: dataobj.disabled_radios_2k,
				secrets_found: dataobj.secrets_found,
				secrets_found_2k: dataobj.secrets_found_2k,
				image_rendering: dataobj.image_rendering,
				speed: dataobj.speed,
				display_names: dataobj.display_names
			},
			startup: {
				startup_pause: dataobj.startup_pause,
				startup_volume: dataobj.startup_volume,
				startup_radio: dataobj.startup_radio,
				startup_radio_2k: dataobj.startup_radio_2k,
				saveprogress_enabled: false,
				saveprogress_index: 0
			},
			extra: {
				bumpers_enabled: true
			}
		}
		
		dataobj = new_dataobj;
	}
	
	if (dataobj.version == 5) { // Update from version 5 to 6
		if (dataobj.devlogs) {
			console.log(`Updating from version 5 to 6`);
		}
		let new_dataobj = {
			version: 6,
			controls: {
				extra_controls: dataobj.controls,
				layout: dataobj.controls.layout,
				controls_separate: dataobj.controls.separate,
				controls_size: dataobj.controls.controls_size,
				consoles_visible: dataobj.controls.controls_visible,
				hyperlink_pause: true
			},
			dev: {
				devlogs: dataobj.dev.devlogs,
				iframe: dataobj.dev.iframe
			},
			radiolist: {
				disabled_radios: dataobj.radiolist.disabled_radios,
				disabled_radios_2k: dataobj.radiolist.disabled_radios_2k,
				secrets_found: dataobj.radiolist.secrets_found,
				secrets_found_2k: dataobj.radiolist.secrets_found_2k,
				image_rendering: dataobj.radiolist.image_rendering,
				speed: dataobj.radiolist.speed,
				display_names: dataobj.radiolist.display_names
			},
			startup: {
				startup_pause: dataobj.startup.startup_pause,
				startup_volume: dataobj.startup.startup_volume,
				startup_radio: dataobj.startup.startup_radio,
				startup_radio_2k: dataobj.startup.startup_radio_2k,
				saveprogress_enabled: dataobj.startup.saveprogress_enabled,
				saveprogress_index: dataobj.startup.saveprogress_index
			},
			extra: {
				bumpers_enabled: dataobj.extra.bumpers_enabled
			}
		}
		
		dataobj = new_dataobj;
	}
	
	if (dataobj.version == 6) { // Update from version 6 to 7
		if (dataobj.devlogs) {
			console.log(`Updating from version 6 to 7`);
		}
		let new_dataobj = {
			version: 7,
			controls: {
				extra_controls: dataobj.controls,
				less_controls: false,
				layout: dataobj.controls.layout,
				controls_separate: dataobj.controls.separate,
				controls_size: dataobj.controls.controls_size,
				consoles_visible: dataobj.controls.controls_visible,
				hyperlink_pause: dataobj.controls.hyperlink_pause
			},
			dev: {
				devlogs: dataobj.dev.devlogs,
				iframe: dataobj.dev.iframe
			},
			radiolist: {
				disabled_radios: dataobj.radiolist.disabled_radios,
				disabled_radios_2k: dataobj.radiolist.disabled_radios_2k,
				secrets_found: dataobj.radiolist.secrets_found,
				secrets_found_2k: dataobj.radiolist.secrets_found_2k,
				image_rendering: dataobj.radiolist.image_rendering,
				speed: dataobj.radiolist.speed,
				display_names: dataobj.radiolist.display_names
			},
			startup: {
				startup_pause: dataobj.startup.startup_pause,
				startup_volume: dataobj.startup.startup_volume,
				startup_radio: dataobj.startup.startup_radio,
				startup_radio_2k: dataobj.startup.startup_radio_2k,
				startup_event: true,
				saveprogress_enabled: dataobj.startup.saveprogress_enabled,
				saveprogress_index: dataobj.startup.saveprogress_index
			},
			extra: {
				bumpers_enabled: dataobj.extra.bumpers_enabled
			}
		}
		
		dataobj = new_dataobj;
	}
	
	begin_loading();
}

function event_startup() {
	for (i=0; i < radio_data.events.length; i++) {
		if (dev_logs) {
			console.log(`Checking if it's ${radio_data.events[i].name}...`);
		}
		let event_start_date = new Date(radio_data.events[i].start_date + "/" + current_date.getFullYear());
		let event_end_date = new Date(radio_data.events[i].end_date + "/" + current_date.getFullYear())
		
		if (event_end_date < event_start_date) {
			event_end_date.setFullYear(current_date.getFullYear() + 1);
		}
		
		if (event_start_date < current_date && current_date < event_end_date) {
			if (dev_logs) {
				console.log(`EVENT STARTED: it's ${radio_data.events[i].name}!`);
			}
			event_id = i;
			document.getElementById("startcontainer").style.backgroundColor = radio_data.events[i].color_bg;
			document.getElementById("startcontainer").style.color = radio_data.events[i].color_fg;
		}
	}
}

function begin_loading() {
	if (dataobj.dev.devlogs) {
		dev_logs = true;
		console.log(`console logs enabled!`);
	}
	
	$.getJSON('/radio/radio.json', function(data) {
		//Code vomit
		radio_data = data;
		//console.log(radio_data.radiolist[1].length);
		var tag = document.createElement('script');
		document.getElementById("menu").style.display = "none";
		tag.src = "https://www.youtube.com/iframe_api";
		var firstScriptTag = document.getElementsByTagName('script')[0];
		firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
		var player;
		if (!save_data) {
			for (var i = 0; i < radio_data.radiolist.length; i++) {
				if (radio_data.radiolist[i].unlock_method == "toggle") {
					dataobj.radiolist.disabled_radios.push(radio_data.radiolist[i].id);
				}
			}
		}
		
		event_startup();

		// Create radiolist
		radiolist_string = "";
		radiolist_string = generate_radiolist(radio_data);
		radiolist_string += `<p><button class="settings_button" onclick="open_settings(1)">Open Settings</button></p>`
		radiolist_string += `<p><a href="./radio2000.html">Switch to Fungi Radio 2000</a></p>`;
		radiolist_string += `<p>Created by <a target="_blank" href="https://colind8.neocities.org/">Colind8</a></p>`
		
		document.getElementById("radiolist").innerHTML += radiolist_string;
		
		
	});
}



function onYouTubeIframeAPIReady() {
	player = new YT.Player('player', {
		height: '390',
		width: '640',
		videoId: 'bzIaqFNDZkA',
		events: {
			'onReady': onPlayerReady,
			'onStateChange': onPlayerStateChange,
			'onError': onError
		}
	});
}

function onPlayerReady(event) {
	starting = false;
	document.getElementById("startcontainer").style.cursor = "pointer";
	let startstatuses = [];
	if (event_id == -1) {
		startstatuses = radio_data.misc.splashtext;
	} else {
		startstatuses = radio_data.events[event_id].splash_text;
	}
	document.getElementById("startstatus").innerHTML = startstatuses[Math.round(Math.random() * (startstatuses.length - 1))];
	if (!dataobj.dev.iframe) {
		document.getElementById("player").style.display = "none";
		document.getElementById("settingbutton_toggle_iframe").className = "setting_disabled_img";
	} else {
		document.getElementById("player").style.display = "inline";
		document.getElementById("settingbutton_toggle_iframe").className = "setting_enabled_img";
	}
	if (!dataobj.controls.extra_controls) {
		document.getElementById("control_rewind").style.display = "none";
		document.getElementById("control_loop").style.display = "none";
		document.getElementById("settingbutton_toggle_controls").className = "setting_disabled_img";
	} else {
		document.getElementById("control_rewind").style.display = "block";
		document.getElementById("control_loop").style.display = "block";
		document.getElementById("settingbutton_toggle_controls").className = "setting_enabled_img";
	}
	if (dev_logs) {
		document.getElementById("settingbutton_toggle_logs").className = "setting_enabled_img";
	} else {
		document.getElementById("settingbutton_toggle_logs").className = "setting_disabled_img";
	}
	document.getElementById(`form_volume`).value = dataobj.startup.startup_volume;
	volume_change(-100 + (Number(dataobj.startup.startup_volume)) );
	setting_toggle_image_rendering(0);
	setting_toggle_speed(0);
	setting_toggle_radio_names(0);
	setting_toggle_startup_pause(0);
	setting_toggle_hyperlink(0);
	setting_toggle_startup_event(0);
}







/*
//////////////////////////////
	CONTROLS
//////////////////////////////
*/
function mute() {
	if (player.isMuted()) {
		player.unMute()
		volume_icon_change(player.getVolume(),0)
	} else {
		player.mute()
		volume_icon_change(player.getVolume(),1)
	}

}

function volume_change(num) {
	current_volume = player.getVolume();
	
	if (dev_logs) {
		console.log(`changing volume from ${current_volume} to ${current_volume + num}`)
	}
	
	if ((current_volume + num) >= 100) {
		player.setVolume(100);
		document.getElementById("volume_status").innerHTML = `100%`;
	} else if ((current_volume + num) <= 0) {
		player.setVolume(0);
		
		document.getElementById("volume_status").innerHTML = `0%`;
	} else {
		player.setVolume(current_volume + num);
		document.getElementById("volume_status").innerHTML = `${current_volume + num}%`;
	}
	volume_icon_change(current_volume + num,player.isMuted())
}

function volume_icon_change(vol,muted) {
	current_volume = vol;
	if (muted == 1) {
		return document.getElementById("control_mute_img").style.backgroundPositionX = `0px`;
	} else if (current_volume >= 75) {
		return document.getElementById("control_mute_img").style.backgroundPositionX = `-64px`;
	} else if (current_volume >= 25) {
		return document.getElementById("control_mute_img").style.backgroundPositionX = `-48px`;
	} else if (current_volume >= 5) {
		return document.getElementById("control_mute_img").style.backgroundPositionX = `-32px`;
	} else {
		return document.getElementById("control_mute_img").style.backgroundPositionX = `-16px`;
	}
}

function pause() {
	if (player.getPlayerState() == 2) {
		player.playVideo()
		document.getElementById("control_pause_img").style.backgroundPositionX = `0px`;
	} else {
		player.pauseVideo()
		document.getElementById("control_pause_img").style.backgroundPositionX = `-16px`;
	}

}

function hyperlink_clicked(){
	if (dataobj.controls.hyperlink_pause) {
		pause();
	}
}

function skip() {
	if (dev_logs) {
		console.log(`Skipping: ${player.getPlaylist().length} > ${player.getPlaylistIndex() + 1}\n${player.getPlaylist().length > (player.getPlaylistIndex() + 1)}`);
	}
	loop_wait = false;
	was_rewinding = false;
	if (player.getPlaylist().length > (player.getPlaylistIndex() + 1)) {
		player.nextVideo();
	} else {
		reshuffle(0);
	}
}

function rewind() {
	loop_wait = false;
	was_rewinding = true;
	player.previousVideo();
}

function toggle_loop() {
	if (loop_enabled) {
		loop_enabled = false;
		document.getElementById('control_loop_img').style.backgroundPositionX = `-64px`;
	} else {
		loop_enabled = true;
		document.getElementById('control_loop_img').style.backgroundPositionX = `-80px`;
	}
}

function seek(amt) {
	player.seekTo(player.getCurrentTime() + amt);
}

function onError(event) {
	if (dev_logs) {
		console.log(`Error: ${event.data}`);
	}
	if (player.getPlaylistIndex() < 199) {
		if (dev_logs) {
			console.log("ERROR: SKIPPING");
		}
		if (was_rewinding == true) {
			if (player.getPlaylistIndex() == 0) {
				skip();
			} else {
				rewind();
			}
			
		} else {
			skip();
		}
		
	} else {
		if (dev_logs) {
			console.log("ERROR: RESHUFFLING")
		}
		reshuffle_index = 0;
		reshuffle(reshuffle_index);
	}
}

function switch_radio(qwer) {
	if (dev_logs) {
		console.log(`SWITCH RADIO: ${qwer}`);
	}
	was_rewinding = false;
	player.mute();
	unmutein = 0;
	document.getElementById('status').innerHTML = "Loading...";
	player.stopVideo();
	radio_id = radio_data.radiolist[qwer].id;
	document.getElementById('favicon').href = `${radio_data.radiolist[qwer].album}`;
	document.getElementById('album_art')
		.setAttribute("src", radio_data.radiolist[qwer].album);
	radio_name = radio_data.radiolist[qwer].name;
	
	if (dev_logs) {
		console.log(`LOADING RADIO: id ${radio_id}, name ${radio_name}`);
	}
	//player.setShuffle(true);
	reshuffle_index = 0;
	reshuffle(reshuffle_index);
}

function reshuffle(ri) {
	if (dev_logs) {
		console.log(`reshuffling`);
	}
	
	radio_shuffle = false;

	player.loadPlaylist({
		list: radio_id,
		listType: "playlist",
		index: ri,
		startSeconds: 0
	});
}

function start() {
	if (starting == false && started == false) {
		if (Number.isNaN(parseInt(location.hash.slice(1))) == false) { // if hash link
			radio_current = parseInt(location.hash.slice(1));
		} else {
			if (event_id != -1 && dataobj.startup.startup_event == true) { // if event active
				radio_current = radio_data.events[event_id].radio_id;
			} else { // regular startup
				for (i=0; i < radio_data.radiolist.length; i++) {
					if (radio_data.radiolist[i].id == dataobj.startup.startup_radio) {
						radio_current = i;
						break;
					}
				}
			}
		}
		
		document.getElementById("body").style.backgroundImage = `url("${radio_data.radiolist[radio_current].bg}")`;
		document.getElementById("containerbg").style.backgroundImage = `url("${radio_data.radiolist[radio_current].bg}")`;
		switch_radio(radio_current);
		document.getElementById("startcontainer").style.animation = "start_fade 0.5s ease-in forwards"
		setTimeout(start2, 500);
		started = true;
	}
}

function start2() {
	document.getElementById("startcontainer").style.display = "none";
	document.getElementById("album_art").style.animation = "album_fadein 0.1s ease-in forwards";
	
	if (player.getPlayerState() == 5) {
		if (dev_logs) {
			console.log(`Playlist failed to load, starting reshuffle search.`);
		}
		reshuffle_search();
	} else {
		player.playVideo();
		
	}
	setTimeout(album_animate, 100);
}

function keycontrols(event) {
	if (document.getElementById("settings_menu").style.display == "block") {
		return;
	}
	switch (event.key) {
		case "m":
			mute();
			break;
		case "k":
			pause();
			break;
		case " ":
			pause();
			break;
		case "j":
			rewind();
			break;
		case "l":
			skip();
			break;
		case "ArrowDown":
			volume_change(-1);
			break;
		case "ArrowUp":
			volume_change(1);
			break;
		case "ArrowLeft":
			seek(-5);
			break;
		case "ArrowRight":
			seek(5);
			break;
		case "a":
			if (menu_open) {
				radiolist_select(radio_current)
			} else {
				radiolist_openup();
			}
			break;
		case "s":
			if (!menu_open) {
				radiolist_openup();
			}
			open_settings(1);
			break;
	}
}








/*
//////////////////////////////
	DISPLAY
//////////////////////////////
*/
function onPlayerStateChange(event) {
	switch (event.data) {
		case -1: // UNSTARTED
			if (dev_logs) {
				console.log(`EVENT: UNSTARTED`);
			}
			
			if ((loop_enabled == true) && (loop_wait == true)) {
				player.previousVideo();
				loop_wait = false;
			}
			
			document.getElementById('status').innerHTML = "Switching Song...";
			document.getElementById('ticker').innerHTML = "";
			break;
		case 0: // ENDED
			if (dev_logs) {
				console.log(`EVENT: ENDED`);
			}
			
			document.getElementById('status').innerHTML = "Reshuffling...";
			reshuffle_index = 0;
			reshuffle(reshuffle_index);
			break;
		case 1: // PLAYING
			if (dev_logs) {
				console.log(`EVENT: PLAYING`);
			}
			document.getElementById("control_pause_img").style.backgroundPositionX = `0px`;
			document.getElementById('status').innerHTML = "Now playing... ";
			if (!radio_shuffle) {
				player.setShuffle(true);
				radio_shuffle = true;
				player.playVideoAt(0);
			}
			if (unmutein < 2) {
				unmutein++;
			}
			if (unmutein == 2) {
				unmutein++;
				player.unMute();
				if (dataobj.startup.startup_pause) {
					player.pauseVideo()
					document.getElementById("control_pause_img").style.backgroundPositionX = `-16px`;
				}
			}
			if (unmutein > 2) {
				if (document.getElementById('ticker').innerHTML.length < 1) {
					document.getElementById('ticker').innerHTML = `<a href="${player.getVideoUrl()}" target="_blank" onclick="hyperlink_clicked()">${document.getElementById('player').title}</a> - ${radio_name}`;
				}
			}
			if (dev_logs) {
				console.log(`unmutein = ${unmutein}`);
			}
			loop_wait = true;
			ticker_scroll_start();
			break;
		case 2: // PAUSED
			if (dev_logs) {
				console.log(`EVENT: PAUSED`);
			}
			
			document.getElementById('status').innerHTML = "Paused... ";
			document.getElementById("control_pause_img").style.backgroundPositionX = `-16px`;
			break;
		case 3: // BUFFERING
			if (dev_logs) {
				console.log(`EVENT: BUFFERING`);
			}
			if (document.getElementById('ticker').innerHTML.length < 1) {
				document.getElementById('status').innerHTML = "Switching Song...";
			}
			break;
		case 5: // CUED
			if (dev_logs) {
				console.log(`EVENT: CUED`);
			}
			
			document.getElementById('status').innerHTML = "Loading... ";
			reshuffle_search();
			break;
	}
}

reshuffle_search = async () => {
	while (player.getPlayerState() == 5) {
		if (dev_logs) {
			console.log(`playlist failed to load, raising index to ${reshuffle_index + 1}`);
		}
		reshuffle_index++;
		reshuffle(reshuffle_index);
		await delay(1000);
	}
}

function ticker_scroll_start() {
	if (dev_logs) {
		console.log(`starting ticker scroll`);
	}
	clearTimeout(ticker_id);
	ticker_id = setTimeout(ticker_wait, 1000,0) //begins the ticker scroll. It will scroll the div right after one second
}

function ticker_scroll(dir) {
	let current_scroll_pos = document.getElementById("ticker").scrollLeft;
	/*if (dev_logs) {
		console.log(`ticker scrolling`);
	}*/
	switch (dir) {
		case 0: // scroll right
			/*if (dev_logs) {
				console.log(`scrolling ticker right`);
				console.log(`from: ${current_scroll_pos}`);
				
			}*/
			document.getElementById("ticker").scrollLeft += 1;
			/*if (dev_logs) {
				console.log(`to: ${document.getElementById("ticker").scrollLeft}`);
				
			}*/
			if (current_scroll_pos == document.getElementById("ticker").scrollLeft) {
				ticker_id = setTimeout(ticker_wait, 1000,1);
			} else {
				ticker_id = setTimeout(ticker_wait, 50,0);
			}
			break;
		case 1: // scroll left
			/*if (dev_logs) {
				console.log(`scrolling ticker left`);
			}*/
			document.getElementById("ticker").scrollLeft -= 1;
			if (current_scroll_pos == document.getElementById("ticker").scrollLeft) {
				ticker_id = setTimeout(ticker_wait, 1000,0);
			} else {
				ticker_id = setTimeout(ticker_wait, 50,1);
			}
			break;
	}
}

function ticker_wait(dir) {
	ticker_scroll(dir);
}

function radiolist_openup() {
	if (menu_open == "true") {
		return;
	}
	document.getElementById("album_art").style.animation = "album_fadeout 0.2s ease-in forwards";
	document.getElementById("body").style.animation = "bg_fadeout 0.5s ease-in forwards";
	setTimeout(radiolist_display, 200);
}

function radiolist_display() {
	menu_open = true;
	setting_toggle_radio_names(0);
	document.getElementById("album").style.display = "none";
	document.getElementById("menu").style.display = "block";
	for (i = 0; i < radiolist_albums.length; i++) {
		radiolist_albums[i].style.animation = "album_fadein 0.1s ease-in " + (i * radiolist_speed) + "s forwards";
	}
}

function radiolist_select(id) {
	menu_open = false;
	for (i = 0; i < radiolist_albums.length; i++) {
		radiolist_albums[i].style.animation = "album_fadeout 0.2s ease-in forwards";
	}

	if (radio_current != id) {
		document.getElementById("containerbg").style.backgroundImage = `url("${radio_data.radiolist[id].bg}")`;
		radio_current = id;
		switch_radio(id);
	}
	setTimeout(album_display, 200);
}

function album_display() {
	document.getElementById("album").style.display = "flex";
	document.getElementById("menu").style.display = "none";
	document.getElementById("album_art").style.animation = "album_fadein 0.1s ease-in forwards";
	document.getElementById("body").style.animation = "bg_fadein 0.5s ease-in forwards";
	document.getElementById("containerbg").style.animation = "bg_crossfade 0.5s ease-in forwards"
	setTimeout(album_animate, 100);
	setTimeout(reset_background, 500);
}

function album_animate() {
	document.getElementById("album_art").style.animation = "albumanimation 4s infinite linear"
}

function reset_background() {
	document.getElementById("containerbg").style.animation = "";
	document.getElementById("body").style.backgroundImage = document.getElementById("containerbg").style.backgroundImage;
	document.getElementById("containerbg").style.opacity = 0;
}





/*
//////////////////////////////
	MENU
//////////////////////////////
*/

function open_settings(open_close) {
	if (open_close == 0) {
		document.getElementById("settings_menu").style.display = "none";
		document.getElementById("body").style.animation = "bg_fadein_some 0.5s ease-in forwards";
		document.getElementById("radiolist").style.display = "block";
		radiolist_display();
	} else {
		document.getElementById("settings_menu").style.display = "block";
		document.getElementById("body").style.animation = "bg_fadeout_more 0.5s ease-in forwards";
		document.getElementById("radiolist").style.display = "none";
	}
	
}

function setting_toggle_controls() {
	if (dataobj.controls.extra_controls) {
		dataobj.controls.extra_controls = false;
		document.getElementById("control_rewind").style.display = "none";
		document.getElementById("control_loop").style.display = "none";
		document.getElementById("settingbutton_toggle_controls").className = "setting_disabled_img";
	} else {
		dataobj.controls.extra_controls = true;
		document.getElementById("control_rewind").style.display = "block";
		document.getElementById("control_loop").style.display = "block";
		document.getElementById("settingbutton_toggle_controls").className = "setting_enabled_img";
	}
}

function setting_toggle_iframe() {
	if (dataobj.dev.iframe) {
		dataobj.dev.iframe = false;
		document.getElementById("player").style.display = "none";
		document.getElementById("settingbutton_toggle_iframe").className = "setting_disabled_img";
	} else {
		dataobj.dev.iframe = true;
		document.getElementById("player").style.display = "inline";
		document.getElementById("settingbutton_toggle_iframe").className = "setting_enabled_img";
	}
}

function setting_toggle_logs() {
	if (dev_logs) {
		dev_logs = false;
		dataobj.dev.devlogs = false;
		console.log(`console logs disabled!`);
		document.getElementById("settingbutton_toggle_logs").className = "setting_disabled_img";
	} else {
		dev_logs = true;
		dataobj.dev.devlogs = true;
		console.log(`console logs enabled!`);
		document.getElementById("settingbutton_toggle_logs").className = "setting_enabled_img";
	}
}

function setting_toggle_hyperlink(type) {
	let hyperlink_pause = dataobj.controls.hyperlink_pause;
	if (type == -1) {
		if (hyperlink_pause) {
			hyperlink_pause = false;
		} else {
			hyperlink_pause = true;
		}
	}
	dataobj.controls.hyperlink_pause = hyperlink_pause;
	if (hyperlink_pause) {
		document.getElementById("settingbutton_toggle_hyperlink").className = "setting_enabled_img";
	} else {
		document.getElementById("settingbutton_toggle_hyperlink").className = "setting_disabled_img";
	}
}

function setting_toggle_image_rendering(type) {
	let image_renderer = dataobj.radiolist.image_rendering;
	if (type == -1) {
		image_renderer++;
		if (image_renderer > 3) {
			image_renderer = 0;
		}
	}
	dataobj.radiolist.image_rendering = image_renderer;
	if (dev_logs) {
		console.log(`Switching image-rendering to ${image_renderer}`);
	}
	switch (image_renderer) {
		case 0:
			document.getElementById("settingbutton_toggle_image_rendering").innerText = "Default";
			document.getElementById("body").style.imageRendering = "auto";
			break;
		case 1:
			document.getElementById("settingbutton_toggle_image_rendering").innerText = "Smooth";
			document.getElementById("body").style.imageRendering = "smooth";
			break;
		case 2:
			document.getElementById("settingbutton_toggle_image_rendering").innerText = "Pixelated";
			document.getElementById("body").style.imageRendering = "pixelated";
			break;
		case 3:
			document.getElementById("settingbutton_toggle_image_rendering").innerText = "Crisp Edges";
			document.getElementById("body").style.imageRendering = "crisp-edges";
			break;
	}
}

function setting_toggle_speed(type) {
	let animation_speed = dataobj.radiolist.speed;
	if (type == -1) {
		animation_speed++;
		if (animation_speed > 6) {
			animation_speed = 0;
		}
	}
	dataobj.radiolist.speed = animation_speed;
	switch (animation_speed) {
		case 0:
			document.getElementById("settingbutton_toggle_speed").innerText = "Normal";
			radiolist_speed = 0.05
			break;
		case 1:
			document.getElementById("settingbutton_toggle_speed").innerText = "Fast";
			radiolist_speed = 0.01
			break;
		case 2:
			document.getElementById("settingbutton_toggle_speed").innerText = "Faster";
			radiolist_speed = 0.005
			break;
		case 3:
			document.getElementById("settingbutton_toggle_speed").innerText = "Instant";
			radiolist_speed = 0
			break;
		case 4:
			document.getElementById("settingbutton_toggle_speed").innerText = "Slowest";
			radiolist_speed = 1
			break;
		case 5:
			document.getElementById("settingbutton_toggle_speed").innerText = "Slower";
			radiolist_speed = 0.5
			break;
		case 6:
			document.getElementById("settingbutton_toggle_speed").innerText = "Slow";
			radiolist_speed = 0.1
			break;
	}
}

function setting_toggle_startup_pause(type) {
	let startup_pause = dataobj.startup.startup_pause;
	if (type == -1) {
		if (startup_pause) {
			startup_pause = false;
		} else {
			startup_pause = true;
		}
	}
	dataobj.startup.startup_pause = startup_pause;
	if (startup_pause) {
		document.getElementById("setting_toggle_startup_pause").className = "setting_enabled_img";
	} else {
		document.getElementById("setting_toggle_startup_pause").className = "setting_disabled_img";
	}
}

function setting_toggle_radio_names(type) {
	let toggle_radio_names = dataobj.radiolist.display_names;
	if (type == -1) {
		if (toggle_radio_names) {
			toggle_radio_names = false;
		} else {
			toggle_radio_names = true;
		}
	}
	dataobj.radiolist.display_names = toggle_radio_names;
	switch (toggle_radio_names) {
		case false:
			document.getElementById("settingbutton_toggle_radio_names").className = "setting_disabled_img";
			for (i=0; i < radio_data.radiolist.length; i++) {
				if (document.getElementById(`radio_name_${i}`)) {
					document.getElementById(`radio_name_${i}`).style.display = "none";
					document.getElementById(`radio_name_${i}`).style.margin = "0em";
				}
			}
			break;
		case true:
			document.getElementById("settingbutton_toggle_radio_names").className = "setting_enabled_img";
			for (i=0; i < radio_data.radiolist.length; i++) {
				if (document.getElementById(`radio_name_${i}`)) {
					document.getElementById(`radio_name_${i}`).style.display = "block";
					document.getElementById(`radio_name_${i}`).style.marginLeft = "0.5em";
					document.getElementById(`radio_name_${i}`).style.marginRight = "0.5em";
				}
			}
			break;
	}
}

function setting_toggle_startup_event(type) {
	let toggle_startup_event = dataobj.startup.startup_event;
	if (type == -1) {
		if (toggle_startup_event) {
			toggle_startup_event = false;
		} else {
			toggle_startup_event = true;
		}
	}
	dataobj.startup.startup_event = toggle_startup_event;
	if (toggle_startup_event) {
		document.getElementById("setting_toggle_startup_event").className = "setting_enabled_img";
	} else {
		document.getElementById("setting_toggle_startup_event").className = "setting_disabled_img";
	}
}

function set_start_volume() {
	let start_volume = document.getElementById("form_volume").value;
	
	dataobj.startup.startup_volume = start_volume;
	return false;
}

function generate_radiolist(r_data_a) {
	r_data = structuredClone(r_data_a);
	
	r_string = ""
	sections = [];
	if (dev_logs) {
		console.log(`Generating radiolist...`);
	}
	
	r_offset = 0;
	r_event = "";
	
	if (event_id != -1) { // TODO: FINISH THIS, OFFSET ALL OTHER RADIOS BY 1 AND MAKE SURE THE EVENT RADIO GOES TO THE RIGHT ID AAAAA
		if (dev_logs) {
			console.log(`Moving event radio to the top...`);
		}
		let event_radio_id = radio_data.events[event_id].radio_id;
		let event_obj = r_data.radiolist[event_radio_id];
		event_obj.section = "Event";
		event_obj.unlock_method = "Default";
		r_data.radiolist.splice(event_radio_id,1);
		r_data.radiolist.unshift(event_obj);
		r_event = event_radio_id;
		r_offset = 1;
		if (dev_logs) {
			console.log(r_data);
		}
		
	}
	
	for (var i = 0; i < r_data.radiolist.length; i++) {
		if (sections.includes(r_data.radiolist[i].section) == false) {
			if (dev_logs) {
				console.log(`Pushing ${r_data.radiolist[i].section}`);
			}
			sections.push(r_data.radiolist[i].section);
		}
	}
	if (dev_logs) {
		console.log(`Sections: ${sections}`);
	}

	event_moved = false;
	
	for (var a = 0; a < sections.length; a++) {
		let items_exist_in_section = false;
		let temp_offset = r_offset;
		if (dev_logs) {
			console.log(`Starting section loop ${a}`);
		}
		for (b = 0; b < r_data.radiolist.length; b++) {
			if (dev_logs) {
				console.log(`Reading radio ${b}: ${r_data.radiolist[b].name}...`);
			}
			
			if (event_id != -1) {
				if ((b == radio_data.events[event_id].radio_id) && (event_moved == false)) {
					if (dev_logs) {
						console.log(`Setting offset back to zero.`);
					}
					//event_moved = true;
					temp_offset = 0;
					continue;
				}
			}
			
			if (r_data.radiolist[b].section == sections[a]) {
				if ((r_data.radiolist[b].unlock_method != "secret") || (dataobj.radiolist.secrets_found.includes(r_data.radiolist[b].unlock_password))) {
					if (customizing_radiolist == false) {
						if (dataobj.radiolist.disabled_radios.includes(r_data.radiolist[b].id) == false) {
							items_exist_in_section = true;
							r_string += `<div class="radiolist_album_div">`
							if (event_id != -1 && b == 0 && a == 0) {
								r_string += `<img class="radiolist_albums" draggable="false" src="${r_data.radiolist[b].album}" onclick="radiolist_select(${r_event})" title="${r_data.radiolist[b].name}">`;
							} else {
								if (r_offset != 0 && r_data.radiolist[b].section != sections[a]) {
									for (c = 0; r_data.radiolist[b - c].section == sections[a]; c++) {
										temp_offset = temp_offset + c;
									}
									if (dev_logs) {
										console.log(`Offset set to ${temp_offset}`);
									}
									r_string += `<img class="radiolist_albums" draggable="false" src="${r_data.radiolist[b].album}" onclick="radiolist_select(${b - temp_offset})" title="${r_data.radiolist[b].name}">`;
								} else {
									r_string += `<img class="radiolist_albums" draggable="false" src="${r_data.radiolist[b].album}" onclick="radiolist_select(${b - temp_offset})" title="${r_data.radiolist[b].name}">`;
								}
							}
							
							r_string += `<div id="radio_name_${b}"><a onclick="hyperlink_clicked()" target="_blank" href="https://www.youtube.com/playlist?list=${r_data.radiolist[b].id}">${r_data.radiolist[b].name}</a></div>`
							r_string += `</div>`
						}
					} else {
						if (dataobj.radiolist.disabled_radios.includes(r_data.radiolist[b].id) == false) {
							items_exist_in_section = true;
							r_string += `<div class="radiolist_album_div">`
							r_string += `<img class="radiolist_albums" id="album_${r_data.radiolist[b].id}" style="filter: none;" draggable="false" src="${r_data.radiolist[b].album}" onclick="radio_disable('${r_data.radiolist[b].id}')" title="${r_data.radiolist[b].name}">`;
							r_string += `<div id="radio_name_${b}">${r_data.radiolist[b].name}</div>`
							r_string += `</div>`
						} else {
							items_exist_in_section = true;
							r_string += `<div class="radiolist_album_div">`
							r_string += `<img class="radiolist_albums" id="album_${r_data.radiolist[b].id}" style="filter: blur(5px);" draggable="false" src="${r_data.radiolist[b].album}" onclick="radio_disable('${r_data.radiolist[b].id}')" title="${r_data.radiolist[b].name}">`;
							r_string += `<div id="radio_name_${b}">${r_data.radiolist[b].name}</div>`
							r_string += `</div>`
						}
					}
				}
			}
		}
		if ((items_exist_in_section == true)) {
			r_string += `<hr>`;
		}
	}
	
	if (dev_logs) {
		console.log(`r_string: ${r_string}`);
	}
	
	return r_string;
}

function setting_customize() {
	customizing_radiolist = true;
	selecting_first_radio = false;
	radiolist_string = "";
	radiolist_string = generate_radiolist(radio_data);
	radiolist_string += `<p><img style="width: 8em;" id="change_first_radio" src="/radio/svg/star_empty.png" onclick="change_first_radio()" title="Change radio on startup"></p>`
	radiolist_string += `<p><button class="settings_button" onclick="finish_customization()">Finish Customization</button></p>`
	
	document.getElementById("radiolist").innerHTML = radiolist_string;
	let radiolist_custom_albums = document.getElementsByClassName("radiolist_albums");
	document.getElementById(`album_${dataobj.startup.startup_radio}`).style.border = "yellow 2px solid";
	open_settings(0);
}

function change_first_radio() {
	if (selecting_first_radio) {
		selecting_first_radio = false;
		document.getElementById(`change_first_radio`).src = "/radio/svg/star_empty.png";
	} else {
		selecting_first_radio = true;
		document.getElementById(`change_first_radio`).src = "/radio/svg/star_full.png";
	}
	
}

function radio_disable(id) {
	if (selecting_first_radio == true) {
		document.getElementById(`album_${dataobj.startup.startup_radio}`).style.border = "yellow 2px none";
		dataobj.startup.startup_radio = id;
		document.getElementById(`album_${id}`).style.border = "yellow 2px solid";
		return;
	}
	
	if (dataobj.radiolist.disabled_radios.includes(id)) {
		if (dev_logs) {
			console.log(`Enabling: ${id}`);
		}
		dataobj.radiolist.disabled_radios.splice(dataobj.radiolist.disabled_radios.indexOf(id),1);
		document.getElementById(`album_${id}`).style.filter = "none";
	} else {
		if (dev_logs) {
			console.log(`Disabling: ${id}`);
		}
		dataobj.radiolist.disabled_radios.push(id);
		document.getElementById(`album_${id}`).style.filter = "blur(5px)";
	}
}

function finish_customization() {
	customizing_radiolist = false;
	radiolist_string = "";
	radiolist_string = generate_radiolist(radio_data);
	radiolist_string += `<p><button class="settings_button" onclick="open_settings(1)">Open Settings</button></p>`;
	radiolist_string += `<p><a target="_blank" href="./radio2000.html">Fungi Radio 2000</a></p>`;
	radiolist_string += `<p>Created by <a target="_blank" href="https://colind8.neocities.org/">Colind8</a></p>`;
	
	document.getElementById("radiolist").innerHTML = radiolist_string;
	open_settings(1);
}

function run_code() {
	let ran_code = document.getElementById("form_code").value;
	let secret_found = false;
	
	if (dataobj.radiolist.secrets_found.includes(ran_code)) {
		window.alert("You already found this secret!");
		return false;
	}
	
	for (var i = 0; i < radio_data.radiolist.length; i++) {
		if (radio_data.radiolist[i].unlock_method == "secret") {
			if (radio_data.radiolist[i].unlock_password == ran_code) {
				secret_found = true;
			}
		}
	}
	
	if (secret_found) {
		dataobj.radiolist.secrets_found.push(ran_code);
		window.alert("Secret found!");
		radiolist_string = "";
		radiolist_string = generate_radiolist(radio_data);
		radiolist_string += `<p><button class="settings_button" onclick="open_settings(1)">Open Settings</button></p>`;
		radiolist_string += `<p><a href="./radio2000.html">Switch to Fungi Radio 2000</a></p>`;
		radiolist_string += `<p>Created by <a target="_blank" href="https://colind8.neocities.org/">Colind8</a></p>`;
		
		document.getElementById("radiolist").innerHTML = radiolist_string;
	} else {
		window.alert("Invalid code!");
	}
	
	document.getElementById("form_code").value = "";
	
	return false;
}