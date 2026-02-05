import { AbsoluteFill, useCurrentFrame, useVideoConfig, staticFile, Img, spring } from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // 色の変化 (ネオン用)
  const hue = (frame * 3) % 360;
  const color = `hsl(${hue}, 100%, 70%)`;
  const shadowColor = `hsl(${hue}, 100%, 50%)`;

  // --- アイドルダンスの改良版 ---

  // 1. リズムの高速化 (10フレームで1拍)
  const beatDuration = 10;
  const beat = (frame / beatDuration);
  const beatIndex = Math.floor(beat) % 4; // 0, 1, 2, 3 の繰り返し

  // 2. スプリングアニメーション (拍ごとのバウンス感)
  const bounce = spring({
    frame: frame % beatDuration,
    fps,
    config: {
      damping: 10,
      stiffness: 100,
    },
  });

  // 3. 座標と回転の計算
  const danceX = Math.sin(beat * Math.PI) * 60; // 左右の揺れを大きく
  const danceY = bounce * -40; // 拍に合わせて跳ねる
  const rotation = Math.sin(beat * Math.PI) * 10; // 傾きを大きく
  const scale = 1 + bounce * 0.1; // 拍に合わせて少し膨らむ

  // 4. ポーズの切り替え (よりダンスらしいパターン)
  // 拍0: 右, 拍1: ニュートラル, 拍2: 左, 拍3: ニュートラル
  let currentPose = staticFile("yukari_test.png");
  if (beatIndex === 0) {
    currentPose = staticFile("yukari_pose_right.png");
  } else if (beatIndex === 2) {
    currentPose = staticFile("yukari_pose_left.png");
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {/* 1. 左上のネオンロゴ */}
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 50,
          fontSize: 60,
          fontWeight: "bold",
          fontFamily: "Arial",
          color: color,
          textShadow: `0 0 10px ${shadowColor}, 0 0 20px ${shadowColor}`,
        }}
      >
        Antigravity!!
      </div>

      {/* 2. キャラクター (ダンス強化版) */}
      <div
        style={{
          position: "absolute",
          right: 250 + danceX,
          bottom: 100 + danceY,
          transform: `rotate(${rotation}deg) scale(${scale})`,
          width: 450,
        }}
      >
        <Img
          src={currentPose}
          style={{
            width: "100%",
            filter: `drop-shadow(0 0 30px ${shadowColor})`
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
