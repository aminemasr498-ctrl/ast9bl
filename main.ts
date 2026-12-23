
radio.setGroup(23)
radio.setTransmitPower(7)

let roll = 512
let pitch = 512
let yaw = 512
let throttle = 512

let lastSignal = -1000
let connected = false
let oldConnected = false

function mapServo(value: number): number {
    return Math.map(value, 0, 1023, 60, 120)
}

radio.onReceivedString(function (packet) {
    let values = packet.split(",")

    if (values.length == 4) {
        let r = parseInt(values[0])
        let p = parseInt(values[1])
        let y = parseInt(values[2])
        let t = parseInt(values[3])

        if (r >= 0 && r <= 1023 &&
            p >= 0 && p <= 1023 &&
            y >= 0 && y <= 1023 &&
            t >= 0 && t <= 1023) {

            roll = r
            pitch = p
            yaw = y
            throttle = t

            lastSignal = input.runningTime()
        }
    }
})

basic.showIcon(IconNames.No)

basic.forever(function () {

    connected = input.runningTime() - lastSignal < 300

    if (connected) {

        let aileron = mapServo(roll)

        // الجناح الأيمن
        robotbit.Servo(robotbit.Servos.S1, aileron)

        // الجناح الأيسر
        robotbit.Servo(robotbit.Servos.S2, 180 - aileron)

        // Elevator
        robotbit.Servo(robotbit.Servos.S3, mapServo(pitch))

        // Rudder
        robotbit.Servo(robotbit.Servos.S4, mapServo(yaw))

        if (!oldConnected) {
            basic.showIcon(IconNames.Yes)
            oldConnected = true
        }

    } else {

        robotbit.Servo(robotbit.Servos.S1, 90)
        robotbit.Servo(robotbit.Servos.S2, 90)
        robotbit.Servo(robotbit.Servos.S3, 90)
        robotbit.Servo(robotbit.Servos.S4, 90)

        if (oldConnected) {
            basic.showIcon(IconNames.No)
            oldConnected = false
        }
    }

    basic.pause(20)
})
