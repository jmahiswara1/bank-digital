module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",
        accent: "#3B82F6",
        background: "#F8FAFC",
        surface: "#FFFFFF",
        textPrimary: "#0F172A",
        textSecondary: "#64748B",
      },
      fontFamily: {
        inter: ['Inter_400Regular', 'sans-serif'],
        interMedium: ['Inter_500Medium', 'sans-serif'],
        interBold: ['Inter_700Bold', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
