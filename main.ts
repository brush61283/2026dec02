let 測聲音 = 0
let 開始時間 = 0
let 結束時間 = 0
let 等待反應 = false
input.onButtonPressed(Button.A, function () {
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 2000))
    測聲音 = randint(1, 10)
    if (測聲音 < 5) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        開始時間 = input.runningTime()
    } else {
        led.plot(3, 3)
        開始時間 = input.runningTime()
        basic.pause(100)
        basic.clearScreen()
    }
})
input.onButtonPressed(Button.B, function () {
    結束時間 = input.runningTime()
    等待反應 = false
    basic.showNumber(結束時間 - 開始時間)
})
