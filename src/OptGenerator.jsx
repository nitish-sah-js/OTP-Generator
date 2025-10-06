import { useState, useEffect } from "react"

export default function OptGenerator() {
  const [otp, setOtp] = useState(null)
  const [secondsLeft, setSecondsLeft] = useState(0)

  const isCounting = secondsLeft > 0

  console.log(isCounting)
  const handleOtpGenerator = (length) => {
    let newOtp = ""
    const digits = "0123456789"
    const array = new Uint32Array(length)
    window.crypto.getRandomValues(array)
    for (let i = 0; i < length; i++) {
      newOtp += digits[array[i] % 10]
    }
    setOtp(newOtp)
    setSecondsLeft(5)
  }
  useEffect(() => {
    if (!isCounting) {
      return
    }
    const intervalid = setInterval(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(intervalid)
  }, [isCounting])

  return (
    <>
      <div className="container">
        <h1 id="opt-title"> OTP GENERATOR</h1>
        <h2 id="opt-display">
          {otp ? otp : "Click 'Generate OTP' to get a code"}
        </h2>
        <p id="otp-timer">
          {isCounting
            ? `Expires in ${secondsLeft} second`
            : otp && "OTP expired. Click the button to generate a new OTP."}
        </p>
        <button
          id="generate-otp-button"
          disabled={isCounting}
          onClick={() => handleOtpGenerator(6)}
        >
          Generate OPT
        </button>
      </div>
    </>
  )
}

//for backend use only
// const crypto = require("crypto")

// function generateSecureOTP(length = 6) {
//   let otp = ""
//   const digits = "0123456789"

//   // Generate random bytes
//   const bytes = crypto.randomBytes(length)
//   for (let i = 0; i < length; i++) {
//     otp += digits[bytes[i] % digits.length]
//   }

//   return otp
// }

// console.log(generateSecureOTP())
