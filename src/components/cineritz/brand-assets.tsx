import React from 'react';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';

export function CineRitzHeaderLogo({ size = 44 }: { size?: number }) {
  const height = size;
  const width = size * 1.15;

  return (
    <Svg width={width} height={height} viewBox="0 0 115 100" accessibilityLabel="CineRitz">
      {/* Red outer circle */}
      <Circle cx="48" cy="50" r="42" fill="#E6121C" />
      {/* Yellow semicircle on the right side */}
      <Path d="M48 16 A34 34 0 0 1 48 84 Z" fill="#FFE600" />
      {/* Red film-strip vertical bar */}
      <Rect x="72" y="8" width="22" height="84" fill="#E6121C" />
      {/* Film-strip perforations */}
      {[14, 26, 38, 50, 62, 74].map((y) => (
        <React.Fragment key={y}>
          <Rect x="75" y={y} width="5" height="6" rx="1" fill="#131313" />
          <Rect x="86" y={y} width="5" height="6" rx="1" fill="#131313" />
        </React.Fragment>
      ))}
      {/* Brand wordmark */}
      <SvgText
        x="48"
        y="57"
        fill="#FFFFFF"
        fontSize="19"
        fontWeight="700"
        textAnchor="middle"
      >
        CineRitz
      </SvgText>
    </Svg>
  );
}

export function CineRitzFooterLogo({ size = 104 }: { size?: number }) {
  const height = size;
  const width = size * 1.16;

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 116 100"
      accessibilityLabel="CineRitz 3D Divinópolis"
    >
      {/* Red outer circle */}
      <Circle cx="48" cy="50" r="44" fill="#E6121C" />
      {/* Yellow semicircle inside right half */}
      <Path d="M48 12 A38 38 0 0 1 48 88 Z" fill="#FFE600" />
      {/* Vertical film strip */}
      <Rect x="73" y="6" width="24" height="88" fill="#E6121C" />
      {[11, 23, 35, 47, 59, 71, 83].map((y) => (
        <React.Fragment key={y}>
          <Rect x="76" y={y} width="5" height="6" rx="1" fill="#131313" />
          <Rect x="89" y={y} width="5" height="6" rx="1" fill="#131313" />
        </React.Fragment>
      ))}
      {/* 3D label */}
      <SvgText x="44" y="34" fill="#1D1D1D" fontSize="22" fontWeight="900" textAnchor="middle">
        3D
      </SvgText>
      <SvgText x="42" y="32" fill="#E53935" fontSize="22" fontWeight="900" textAnchor="middle">
        3D
      </SvgText>
      {/* Main wordmark */}
      <SvgText
        x="46"
        y="59"
        fill="#FFFFFF"
        fontSize="19"
        fontWeight="700"
        textAnchor="middle"
      >
        CineRitz
      </SvgText>
      <SvgText
        x="42"
        y="71"
        fill="#FFFFFF"
        fontSize="8.5"
        fontWeight="500"
        textAnchor="middle"
      >
        Divinópolis
      </SvgText>
    </Svg>
  );
}

export function GoogleIcon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityLabel="Google">
      <Path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <Path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <Path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <Path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </Svg>
  );
}

export function SuccessCheckIcon({ size = 58 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60" accessibilityLabel="Sucesso">
      <Rect width="60" height="60" rx="10" fill="#4ECB71" />
      <Path
        d="M15 31.5L25.5 42L46 19"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

export function ProfileAvatar({ size = 180 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 180 180" accessibilityLabel="Avatar do perfil">
      <Circle cx="90" cy="90" r="90" fill="#D9D9D9" />
      <G fill="#000000">
        <Circle cx="90" cy="64" r="34" />
        <Path d="M22 150 C34 114, 62 102, 90 102 C118 102, 146 114, 158 150 A90 90 0 0 1 22 150 Z" />
      </G>
    </Svg>
  );
}
