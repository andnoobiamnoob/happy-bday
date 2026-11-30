const celebration = document.querySelector(".celebrations");
    const colors = ["#ff6b5f", "#7657e8", "#ffd84d", "#43c9aa", "#ffabd0"];

    for (let i = 0; i < 34; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.setProperty("--x", `${(i * 37) % 100}%`);
      piece.style.setProperty("--color", colors[i % colors.length]);
      piece.style.setProperty("--duration", `${5 + (i % 7)}s`);
      piece.style.setProperty("--delay", `${-((i * 13) % 11)}s`);
      piece.style.setProperty("--rotation", `${i * 29}deg`);
      piece.style.setProperty("--drift", `${(i % 2 ? 1 : -1) * (15 + (i % 5) * 9)}px`);
      celebration.append(piece);
    }

    ["#ff6b5f", "#7657e8", "#ffd84d", "#43c9aa", "#ffabd0"].forEach((color, i) => {
      const balloon = document.createElement("span");
      balloon.className = "balloon";
      balloon.style.setProperty("--x", `${7 + i * 19}%`);
      balloon.style.setProperty("--color", color);
      balloon.style.setProperty("--duration", `${13 + i * 1.7}s`);
      balloon.style.setProperty("--delay", `${-i * 3}s`);
      celebration.append(balloon);
    });

    const birthdaySong = document.querySelector("#birthday-song");
    const playButton = document.querySelector("#play-button");
    const playStatus = document.querySelector("#play-status");
    const surpriseVideo = document.querySelector("#surprise-video");
    const surpriseAudio = document.querySelector("#surprise-audio");
    const surpriseButton = document.querySelector("#surprise-button");
    const surpriseStatus = document.querySelector("#surprise-status");

    playButton.addEventListener("click", async () => {
      if (birthdaySong.paused) {
        surpriseVideo.pause();
        surpriseAudio.pause();
        try {
          await birthdaySong.play();
        } catch (error) {
          playStatus.textContent = error instanceof Error
            ? `Playback failed: ${error.message}`
            : "Playback failed for an unknown reason.";
        }
      } else {
        birthdaySong.pause();
      }
    });

    birthdaySong.addEventListener("play", () => {
      playButton.textContent = "Pause the birthday song ⏸";
      playStatus.textContent = "Now playing: Happy Birthday Meme Song! 🎂";
    });

    birthdaySong.addEventListener("pause", () => {
      if (!birthdaySong.ended) {
        playButton.textContent = "Play the birthday song ♫";
        playStatus.textContent = "Song paused.";
      }
    });

    birthdaySong.addEventListener("ended", () => {
      playButton.textContent = "Play the birthday song ♫";
      playStatus.textContent = "Song complete. Encore? Press play again! 🎉";
    });

    surpriseButton.addEventListener("click", async () => {
      if (!surpriseVideo.paused || !surpriseAudio.paused) {
        surpriseVideo.pause();
        surpriseAudio.pause();
        return;
      }

      birthdaySong.pause();
      surpriseVideo.hidden = false;
      const playback = [];
      if (!surpriseAudio.ended) playback.push(surpriseAudio.play());
      playback.push(surpriseVideo.play());

      try {
        await Promise.all(playback);
      } catch (error) {
        surpriseVideo.pause();
        surpriseAudio.pause();
        surpriseStatus.textContent = error instanceof Error
          ? `Surprise playback failed: ${error.message}`
          : "Surprise playback failed for an unknown reason.";
      }
    });

    const setSurprisePlaying = () => {
      surpriseButton.textContent = "Pause the surprise";
      surpriseButton.setAttribute("aria-pressed", "true");
      surpriseStatus.textContent = "Surprise playing! 🎉";
    };

    surpriseVideo.addEventListener("play", setSurprisePlaying);
    surpriseAudio.addEventListener("play", setSurprisePlaying);

    const setSurprisePaused = () => {
      if (surpriseVideo.paused && surpriseAudio.paused && !surpriseVideo.ended) {
        surpriseButton.textContent = "wanna see a surprise?";
        surpriseButton.setAttribute("aria-pressed", "false");
        surpriseStatus.textContent = "Surprise paused.";
      }
    };

    surpriseVideo.addEventListener("pause", setSurprisePaused);
    surpriseAudio.addEventListener("pause", setSurprisePaused);

    surpriseVideo.addEventListener("ended", () => {
      surpriseAudio.pause();
      surpriseAudio.currentTime = 0;
      surpriseVideo.currentTime = 0;
      surpriseButton.textContent = "wanna see a surprise?";
      surpriseButton.setAttribute("aria-pressed", "false");
      surpriseStatus.textContent = "Surprise complete. 🎂";
    });

    birthdaySong.addEventListener("error", () => {
      playStatus.textContent = "Couldn’t load the song. Check that birthday-song.mp3 is beside this page.";
    });
