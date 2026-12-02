let 等待反應 = false
let 搶按 = false
let 開始時間 = 0
let 結束時間 = 0
input.onButtonPressed(Button.A, function () {
    等待反應 = false
    basic.showIcon(IconNames.Heart)
    搶按 = false
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.clearScreen()
    basic.pause(randint(1000, 2000))
    if (!(搶按)) {
        led.plot(3, 3)
        開始時間 = input.runningTime()
        等待反應 = true
        basic.pause(100)
        basic.clearScreen()
    }
})
input.onButtonPressed(Button.B, function () {
    if (等待反應) {
        結束時間 = input.runningTime()
        等待反應 = false
        basic.showNumber(結束時間 - 開始時間)
    } else {
        basic.showIcon(IconNames.No)
        搶按 = true
    }
})
