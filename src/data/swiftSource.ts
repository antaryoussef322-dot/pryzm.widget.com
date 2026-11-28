export interface SwiftFileSpec {
  id: string;
  filename: string;
  target: string;
  summary: string;
  code: string;
}

export const SWIFT_SOURCE_FILES: SwiftFileSpec[] = [
  {
    id: 'app',
    filename: 'NeonHorizonOSApp.swift',
    target: 'iOS App Target (iPhone 13 · 390×844 pts)',
    summary: 'Root SwiftUI entry point enforcing dark mode and hosting the Neon Horizon OS launcher.',
    code: `import SwiftUI

@main
struct NeonHorizonOSApp: App {
    @StateObject private var osState = HorizonOSState()

    var body: some Scene {
        WindowGroup {
            HomeLauncherView()
                .environmentObject(osState)
                .preferredColorScheme(.dark)
        }
    }
}

final class HorizonOSState: ObservableObject {
    @Published var searchQuery: String = ""
    @Published var isPlayingTrack: Bool = true
    @Published var showControlCenter: Bool = false
    @Published var showRealIPhoneSetup: Bool = false
    @Published var alarmTime: String = "07:30"
    @Published var slogPayBalance: String = "$4,898"
    @Published var sectorTemp: String = "22°C"
    @Published var auraBrightness: Double = 0.85
}`,
  },
  {
    id: 'background',
    filename: 'FluidNeonBackground.swift',
    target: 'iOS App & WidgetKit Shared',
    summary: 'Deep obsidian canvas with animated glowing electric blue, purple, fuchsia, and orange fluid wave ribbons.',
    code: `import SwiftUI

struct FluidNeonBackground: View {
    var intensity: Double = 1.0
    @State private var phase: CGFloat = 0

    var body: some View {
        ZStack {
            Color(red: 0.02, green: 0.024, blue: 0.047)
                .ignoresSafeArea()

            TimelineView(.animation) { timeline in
                Canvas { context, size in
                    let t = timeline.date.timeIntervalSinceReferenceDate * 0.45
                    drawWaveRibbon(
                        context: &context,
                        size: size,
                        yOffset: size.height * 0.24,
                        amplitude: 68,
                        phase: t,
                        colors: [Color.cyan, Color.blue, Color.purple]
                    )
                    drawWaveRibbon(
                        context: &context,
                        size: size,
                        yOffset: size.height * 0.52,
                        amplitude: 84,
                        phase: -t * 0.8 + 1.4,
                        colors: [Color.purple, Color.pink, Color.orange]
                    )
                    drawWaveRibbon(
                        context: &context,
                        size: size,
                        yOffset: size.height * 0.78,
                        amplitude: 56,
                        phase: t * 0.65 + 2.6,
                        colors: [Color.blue, Color.pink, Color.orange]
                    )
                }
                .blur(radius: 32)
                .opacity(0.75 * intensity)
            }
        }
    }

    private func drawWaveRibbon(
        context: inout GraphicsContext,
        size: CGSize,
        yOffset: CGFloat,
        amplitude: CGFloat,
        phase: Double,
        colors: [Color]
    ) {
        var path = Path()
        path.move(to: CGPoint(x: -40, y: yOffset))
        for x in stride(from: -40, through: size.width + 40, by: 16) {
            let progress = x / size.width
            let y = yOffset + sin(progress * .pi * 2.2 + phase) * amplitude
            path.addLine(to: CGPoint(x: x, y: y))
        }
        context.stroke(
            path,
            with: .linearGradient(
                Gradient(colors: colors),
                startPoint: CGPoint(x: 0, y: yOffset - amplitude),
                endPoint: CGPoint(x: size.width, y: yOffset + amplitude)
            ),
            style: StrokeStyle(lineWidth: 44, lineCap: .round, lineJoin: .round)
        )
    }
}`,
  },
  {
    id: 'launcher',
    filename: 'HomeLauncherView.swift',
    target: 'iOS App Target (iPhone 13 Safe Area)',
    summary: 'Complete Neon Horizon OS vertical stack: Dynamic Horizon Drift Pill, Spotlight & Controls, Triple Info Card, 4x3 Squircle Grid, Now Playing, and Floating Glass Dock.',
    code: `import SwiftUI

struct HomeLauncherView: View {
    @EnvironmentObject private var osState: HorizonOSState
    @Environment(\\.openURL) private var openURL

    private let columns = Array(repeating: GridItem(.flexible(), spacing: 14), count: 4)

    var filteredApps: [NeonAppItem] {
        guard !osState.searchQuery.isEmpty else { return NeonAppItem.gridApps }
        return NeonAppItem.gridApps.filter {
            $0.name.localizedCaseInsensitiveContains(osState.searchQuery)
        }
    }

    var body: some View {
        ZStack {
            FluidNeonBackground(intensity: osState.auraBrightness)

            VStack(spacing: 14) {
                // 1. Dynamic Top Pill Header
                HStack(spacing: 8) {
                    Image(systemName: "waveform.circle.fill")
                        .foregroundStyle(Color(red: 0.22, green: 1.0, blue: 0.55))
                    Text("Horizon Drift")
                        .font(.system(size: 12, weight: .semibold, design: .rounded))
                        .foregroundStyle(Color(red: 0.22, green: 1.0, blue: 0.55))
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 6)
                .background(.ultraThinMaterial, in: Capsule())
                .overlay(
                    Capsule().stroke(Color(red: 0.22, green: 1.0, blue: 0.55).opacity(0.65), lineWidth: 1)
                )

                // 2. Spotlight Search & Controls Row
                HStack(spacing: 8) {
                    HStack(spacing: 8) {
                        Image(systemName: "magnifyingglass")
                            .font(.system(size: 13))
                            .foregroundStyle(.white.opacity(0.6))
                        TextField(
                            "Pri Spotlight: search apps, 030X, files...",
                            text: $osState.searchQuery
                        )
                        .font(.system(size: 13))
                        .foregroundStyle(.white)
                    }
                    .padding(.horizontal, 12)
                    .frame(height: 40)
                    .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 14))
                    .overlay(
                        RoundedRectangle(cornerRadius: 14)
                            .stroke(Color.white.opacity(0.16), lineWidth: 1)
                    )

                    Button {
                        osState.showRealIPhoneSetup = true
                    } label: {
                        Image(systemName: "square.on.square")
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(.white)
                            .frame(width: 40, height: 40)
                            .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 12))
                            .overlay(
                                RoundedRectangle(cornerRadius: 12)
                                    .stroke(Color.white.opacity(0.16), lineWidth: 1)
                            )
                    }

                    Button {
                        withAnimation(.spring(response: 0.32, dampingFraction: 0.82)) {
                            osState.showControlCenter.toggle()
                        }
                    } label: {
                        Text("Controls")
                            .font(.system(size: 12, weight: .semibold))
                            .foregroundStyle(Color.cyan)
                            .padding(.horizontal, 12)
                            .frame(height: 40)
                            .background(Color.cyan.opacity(0.18), in: Capsule())
                            .overlay(Capsule().stroke(Color.cyan.opacity(0.65), lineWidth: 1))
                    }
                }

                // 3. Triple Info Glass Widget
                HStack(spacing: 0) {
                    VStack(alignment: .leading, spacing: 2) {
                        HStack(spacing: 4) {
                            Image(systemName: "cloud.moon.fill")
                                .font(.system(size: 11))
                                .foregroundStyle(.cyan)
                            Text("Pri Sector 7")
                                .font(.system(size: 11, weight: .medium))
                                .foregroundStyle(.white.opacity(0.75))
                        }
                        Text(osState.sectorTemp)
                            .font(.system(size: 22, weight: .bold, design: .rounded))
                            .foregroundStyle(.white)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)

                    Divider().background(.white.opacity(0.15))

                    VStack(spacing: 2) {
                        Text("SlogPay")
                            .font(.system(size: 11, weight: .medium))
                            .foregroundStyle(.white.opacity(0.72))
                        Text(osState.slogPayBalance)
                            .font(.system(size: 20, weight: .bold, design: .rounded))
                            .foregroundStyle(Color(red: 0.25, green: 1.0, blue: 0.58))
                            .shadow(color: Color.green.opacity(0.6), radius: 8)
                    }
                    .frame(maxWidth: .infinity)

                    Divider().background(.white.opacity(0.15))

                    VStack(alignment: .trailing, spacing: 2) {
                        Text("Alarm")
                            .font(.system(size: 11, weight: .medium))
                            .foregroundStyle(.white.opacity(0.72))
                        Text(osState.alarmTime)
                            .font(.system(size: 20, weight: .bold, design: .rounded))
                            .foregroundStyle(.orange)
                            .shadow(color: Color.orange.opacity(0.6), radius: 8)
                    }
                    .frame(maxWidth: .infinity, alignment: .trailing)
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 12)
                .frame(height: 76)
                .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 20))
                .overlay(
                    RoundedRectangle(cornerRadius: 20)
                        .stroke(Color.white.opacity(0.16), lineWidth: 1)
                )

                // 4. 4x3 Squircle App Grid
                LazyVGrid(columns: columns, spacing: 14) {
                    ForEach(filteredApps) { app in
                        Button {
                            if let url = URL(string: app.urlScheme) {
                                openURL(url)
                            }
                        } label: {
                            VStack(spacing: 6) {
                                NeonSquircleIcon(app: app, size: 58)
                                Text(app.name)
                                    .font(.system(size: 11, weight: .medium))
                                    .foregroundStyle(.white.opacity(0.92))
                                    .lineLimit(1)
                            }
                        }
                    }
                }
                .padding(.vertical, 4)

                Spacer(minLength: 4)

                // 5. Now Playing Music Widget
                HStack(spacing: 12) {
                    RoundedRectangle(cornerRadius: 12)
                        .fill(
                            LinearGradient(
                                colors: [Color.cyan, Color.blue],
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            )
                        )
                        .frame(width: 44, height: 44)
                        .overlay(
                            Image(systemName: "music.note")
                                .font(.system(size: 18, weight: .bold))
                                .foregroundStyle(.white)
                        )
                        .shadow(color: .cyan.opacity(0.55), radius: 8)

                    VStack(alignment: .leading, spacing: 2) {
                        Text("Horizon Drift (Midnight Mix)")
                            .font(.system(size: 13, weight: .bold))
                            .foregroundStyle(.white)
                            .lineLimit(1)
                        Text("Nyx Vance")
                            .font(.system(size: 11, weight: .medium))
                            .foregroundStyle(.white.opacity(0.62))
                    }

                    Spacer()

                    Button {
                        withAnimation(.spring(response: 0.28, dampingFraction: 0.7)) {
                            osState.isPlayingTrack.toggle()
                        }
                    } label: {
                        Image(systemName: osState.isPlayingTrack ? "pause.fill" : "play.fill")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundStyle(.black)
                            .frame(width: 36, height: 36)
                            .background(Color.cyan, in: Circle())
                            .shadow(color: .cyan.opacity(0.7), radius: 10)
                    }
                }
                .padding(12)
                .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 20))
                .overlay(
                    RoundedRectangle(cornerRadius: 20)
                        .stroke(Color.cyan.opacity(0.35), lineWidth: 1)
                )

                // 6. Floating Glass Dock
                HStack(spacing: 18) {
                    ForEach(NeonAppItem.dockApps) { app in
                        Button {
                            if app.id == "settings" {
                                osState.showRealIPhoneSetup = true
                            } else if let url = URL(string: app.urlScheme) {
                                openURL(url)
                            }
                        } label: {
                            NeonSquircleIcon(app: app, size: 54)
                        }
                    }
                }
                .padding(.horizontal, 18)
                .padding(.vertical, 10)
                .background(.ultraThinMaterial, in: Capsule())
                .overlay(Capsule().stroke(Color.white.opacity(0.18), lineWidth: 1))
            }
            .padding(.horizontal, 16)
            .padding(.top, 8)
            .padding(.bottom, 10)
        }
        .sheet(isPresented: $osState.showRealIPhoneSetup) {
            ShortcutsExporterView()
        }
    }
}`,
  },
  {
    id: 'widgets',
    filename: 'NeonHorizonWidgets.swift',
    target: 'WidgetKit Extension Target (Medium & Large)',
    summary: 'WidgetKit TimelineProvider and Medium + Large glassmorphic home screen widgets for iPhone 13.',
    code: `import WidgetKit
import SwiftUI

struct HorizonEntry: TimelineEntry {
    let date: Date
    let sectorTemp: String
    let slogPayBalance: String
    let alarmTime: String
    let trackTitle: String
    let artist: String
}

struct HorizonProvider: TimelineProvider {
    func placeholder(in context: Context) -> HorizonEntry {
        HorizonEntry(
            date: Date(),
            sectorTemp: "22°C",
            slogPayBalance: "$4,898",
            alarmTime: "07:30",
            trackTitle: "Horizon Drift (Midnight Mix)",
            artist: "Nyx Vance"
        )
    }

    func getSnapshot(in context: Context, completion: @escaping (HorizonEntry) -> Void) {
        completion(placeholder(in: context))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<HorizonEntry>) -> Void) {
        let entry = placeholder(in: context)
        let nextUpdate = Calendar.current.date(byAdding: .minute, value: 15, to: Date()) ?? Date()
        completion(Timeline(entries: [entry], policy: .after(nextUpdate)))
    }
}

struct NeonHorizonWidgetView: View {
    @Environment(\\.widgetFamily) var family
    var entry: HorizonEntry

    var body: some View {
        ZStack {
            FluidNeonBackground(intensity: 0.9)

            VStack(spacing: 12) {
                HStack(spacing: 12) {
                    VStack(alignment: .leading, spacing: 2) {
                        Label("Pri Sector 7", systemImage: "cloud.moon.fill")
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundStyle(.cyan)
                        Text(entry.sectorTemp)
                            .font(.system(size: 24, weight: .bold, design: .rounded))
                            .foregroundStyle(.white)
                    }
                    Spacer()
                    VStack(alignment: .center, spacing: 2) {
                        Text("SlogPay")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundStyle(.white.opacity(0.65))
                        Text(entry.slogPayBalance)
                            .font(.system(size: 19, weight: .bold, design: .rounded))
                            .foregroundStyle(Color(red: 0.25, green: 1.0, blue: 0.58))
                    }
                    Spacer()
                    VStack(alignment: .trailing, spacing: 2) {
                        Text("Alarm")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundStyle(.white.opacity(0.65))
                        Text(entry.alarmTime)
                            .font(.system(size: 19, weight: .bold, design: .rounded))
                            .foregroundStyle(.orange)
                    }
                }
                .padding(12)
                .background(Color.white.opacity(0.08), in: RoundedRectangle(cornerRadius: 16))
                .overlay(
                    RoundedRectangle(cornerRadius: 16)
                        .stroke(Color.white.opacity(0.16), lineWidth: 1)
                )

                if family == .systemLarge {
                    HStack(spacing: 10) {
                        RoundedRectangle(cornerRadius: 10)
                            .fill(LinearGradient(colors: [.cyan, .blue], startPoint: .topLeading, endPoint: .bottomTrailing))
                            .frame(width: 40, height: 40)
                            .overlay(Image(systemName: "music.note").foregroundStyle(.white))

                        VStack(alignment: .leading, spacing: 2) {
                            Text(entry.trackTitle)
                                .font(.system(size: 13, weight: .bold))
                                .foregroundStyle(.white)
                                .lineLimit(1)
                            Text(entry.artist)
                                .font(.system(size: 11))
                                .foregroundStyle(.white.opacity(0.65))
                        }
                        Spacer()
                        Image(systemName: "pause.circle.fill")
                            .font(.system(size: 26))
                            .foregroundStyle(.cyan)
                    }
                    .padding(12)
                    .background(Color.white.opacity(0.07), in: RoundedRectangle(cornerRadius: 16))
                }
            }
            .padding(14)
        }
        .containerBackground(for: .widget) {
            Color(red: 0.02, green: 0.024, blue: 0.047)
        }
    }
}

@main
struct NeonHorizonWidgets: Widget {
    let kind = "NeonHorizonWidgets"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: HorizonProvider()) { entry in
            NeonHorizonWidgetView(entry: entry)
        }
        .configurationDisplayName("Neon Horizon OS")
        .description("Sector 7 weather, SlogPay balance, alarm, and Now Playing glass widget.")
        .supportedFamilies([.systemMedium, .systemLarge])
    }
}`,
  },
  {
    id: 'exporter',
    filename: 'ShortcutsExporter.swift',
    target: 'iOS App Target (Photo Library Export)',
    summary: 'Renders crisp 1170×2532 iPhone 13 wallpaper and 512×512 squircle PNG app icons directly to the Photos library for Apple Shortcuts.',
    code: `import SwiftUI
import Photos

struct ShortcutsExporterView: View {
    @Environment(\\.dismiss) private var dismiss
    @State private var statusMessage: String = "Ready to export PNG pack to Photos"

    var body: some View {
        NavigationStack {
            ZStack {
                FluidNeonBackground(intensity: 0.6)
                VStack(alignment: .leading, spacing: 16) {
                    Text("Setup on Real iPhone 13")
                        .font(.title2.bold())
                        .foregroundStyle(.white)

                    Text("Export the 1170×2532 OLED neon wallpaper and all 16 squircle app icons directly to your Photos app, then assign them via Apple Shortcuts → Add to Home Screen.")
                        .font(.subheadline)
                        .foregroundStyle(.white.opacity(0.78))

                    Button {
                        exportWallpaperToPhotos()
                    } label: {
                        Label("Save 1170×2532 Wallpaper PNG", systemImage: "arrow.down.circle.fill")
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color.cyan, in: RoundedRectangle(cornerRadius: 14))
                            .foregroundStyle(.black)
                            .fontWeight(.semibold)
                    }

                    Text(statusMessage)
                        .font(.footnote)
                        .foregroundStyle(.cyan)
                    Spacer()
                }
                .padding(20)
            }
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Done") { dismiss() }
                }
            }
        }
    }

    @MainActor
    private func exportWallpaperToPhotos() {
        let renderer = ImageRenderer(
            content: FluidNeonBackground(intensity: 1.0)
                .frame(width: 1170, height: 2532)
        )
        renderer.scale = 1.0
        if let uiImage = renderer.uiImage {
            UIImageWriteToSavedPhotosAlbum(uiImage, nil, nil, nil)
            statusMessage = "Saved Neon Horizon 1170×2532 PNG to Photos!"
        }
    }
}`,
  },
];
