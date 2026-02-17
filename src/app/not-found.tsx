"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <div className="cat-wrapper">
        <div className="cat">
          <div className="ear left-ear"></div>
          <div className="ear right-ear"></div>

          <div className="face">
            <div className="eyes">
              <div className="eye left-eye"></div>
              <div className="eye right-eye"></div>
            </div>
            <div className="nose"></div>
          </div>

          <div className="body"></div>
          <div className="tail"></div>
        </div>

        <div className="yarn"></div>
      </div>

      <h1 className="title">404</h1>
      <p className="subtitle">This page chased a laser pointer and never came back.</p>

      <Link href="/" className="button">
        🏠 Take me home
      </Link>

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a, #1e1b4b);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
          overflow: hidden;
        }

        .cat-wrapper {
          position: relative;
          height: 200px;
          margin-bottom: 40px;
        }

        .cat {
          position: relative;
          width: 120px;
          height: 120px;
          animation: bounce 2s infinite ease-in-out;
        }

        .face {
          position: absolute;
          width: 100px;
          height: 90px;
          background: #facc15;
          border-radius: 50%;
          top: 10px;
          left: 10px;
        }

        .ear {
          position: absolute;
          width: 30px;
          height: 40px;
          background: #facc15;
          top: -15px;
          border-radius: 50% 50% 0 0;
        }

        .left-ear { left: 15px; transform: rotate(-15deg); }
        .right-ear { right: 15px; transform: rotate(15deg); }

        .eyes {
          display: flex;
          justify-content: space-around;
          margin-top: 30px;
        }

        .eye {
          width: 15px;
          height: 20px;
          background: black;
          border-radius: 50%;
          animation: blink 4s infinite;
        }

        .nose {
          width: 10px;
          height: 10px;
          background: pink;
          border-radius: 50%;
          margin: 10px auto;
        }

        .body {
          position: absolute;
          width: 110px;
          height: 70px;
          background: #facc15;
          border-radius: 60px;
          top: 70px;
          left: 5px;
        }

        .tail {
          position: absolute;
          width: 60px;
          height: 15px;
          background: #facc15;
          border-radius: 20px;
          right: -40px;
          top: 80px;
          transform-origin: left center;
          animation: wag 1s infinite ease-in-out alternate;
        }

        .yarn {
          position: absolute;
          width: 25px;
          height: 25px;
          background: #ec4899;
          border-radius: 50%;
          right: -80px;
          top: 90px;
          animation: float 2s infinite ease-in-out;
        }

        .title {
          font-size: 6rem;
          font-weight: 800;
        }

        .subtitle {
          margin-top: 10px;
          color: #cbd5e1;
        }

        .button {
          margin-top: 20px;
          padding: 12px 24px;
          background: linear-gradient(90deg, #6366f1, #a855f7);
          border-radius: 999px;
          text-decoration: none;
          color: white;
          font-weight: 600;
          transition: 0.3s;
        }

        .button:hover {
          transform: scale(1.05);
        }

        @keyframes blink {
          0%, 90%, 100% { height: 20px; }
          95% { height: 2px; }
        }

        @keyframes wag {
          from { transform: rotate(10deg); }
          to { transform: rotate(-20deg); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
