import { $ } from "bun"
import path from "node:path"

const version = process.argv[2] || ""
const OUTFILE = "packages/opencode/bin/manbo"

if (!version) {
  console.error("Usage: bun run build.ts <version>")
  process.exit(1)
}

async function build() {
  const opencodeDir = path.resolve("packages/opencode")
  const nodeModulesBin = path.join(opencodeDir, "node_modules", ".bin")
  const distDir = path.join(opencodeDir, "dist")

  await Bun.write(OUTFILE, "#!/usr/bin/env node\n")

  await buildCopy(path.join(nodeModulesBin, "manbo"), OUTFILE)

  await buildDarwin(opencodeDir, "x64")
  await buildDarwin(opencodeDir, "arm64")
  await buildLinux(opencodeDir, "x64")
  await buildLinux(opencodeDir, "arm64")
  await buildWindows(opencodeDir, "x64")
  await buildWindows(opencodeDir, "arm64")

  await buildDevPackage(opencodeDir, distDir)

  await writeHelpPage(opencodeDir, distDir)
  await writeReadmePage(opencodeDir, distDir)

  console.log(`Done building ${version}`)
}

async function buildCopy(source: string, target: string) {
  const content = await Bun.file(source).arrayBuffer()
  await Bun.write(target, Buffer.from(content), { mode: 0o755 })
}

async function buildDarwin(dir: string, arch: string) {
  const name = `@manbo-ai/manbocode-darwin-${arch}`
  const url = `https://registry.npmjs.org/-/binary/${name}/${version}/${name}-${version}-macos.tar.gz`
  const dest = path.join(dir, "dist", "node", name, "bin", "manbo")
  await buildBuild(url, dest, dir)
}

async function buildLinux(dir: string, arch: string) {
  const name = `@manbo-ai/manbocode-linux-${arch}`
  const url = `https://registry.npmjs.org/-/binary/${name}/${version}/${name}-${version}-linux.tar.gz`
  const dest = path.join(dir, "dist", "node", name, "bin", "manbo")
  await buildBuild(url, dest, dir)
}

async function buildWindows(dir: string, arch: string) {
  const name = `@manbo-ai/manbocode-windows-${arch}`
  const url = `https://registry.npmjs.org/-/binary/${name}/${version}/${name}-${version}-win.zip`
  const dest = path.join(dir, "dist", "node", name, "bin", "manbo.exe")
  await buildBuild(url, dest, dir)
}

async function buildBuild(url: string, dest: string, dir: string) {
  const tmp = path.join(dir, "tmp", "build.tar.gz")
  await $`mkdir -p ${path.dirname(dest)}`.cwd(dir)
  await $`curl -L ${url} -o ${tmp}`.cwd(dir)
  if (url.endsWith(".zip")) {
    await $`unzip -o ${tmp} -d ${path.dirname(dest)}`.cwd(dir)
  } else {
    await $`tar -xzf ${tmp} -C ${path.dirname(dest)}`.cwd(dir)
  }
  await Bun.file(tmp).delete()
}

async function buildDevPackage(dir: string, distDir: string) {
  const targetDir = path.join(distDir, "node", "@manbo-ai", "manbocode-dev")
  await $`mkdir -p ${targetDir}`.cwd(dir)
  await Bun.write(path.join(targetDir, "package.json"), JSON.stringify({
    name: "@manbo-ai/manbocode-dev",
    version: "0.0.0",
    os: ["darwin", "linux", "win32"],
    cpu: ["x64", "arm64"],
    main: "./bin/manbo",
  }, null, 2))
  await $`cp -r bin ${targetDir}/bin`.cwd(dir)
}

async function writeHelpPage(dir: string, distDir: string) {
  const helpPage = path.join(distDir, "node", "@manbo-ai", "manbocode-dev", "help.txt")
  const proc = Bun.spawn(["bun", "run", path.join(dir, "bin", "manbo"), "--help"], {
    stdout: "pipe",
    stderr: "inherit",
    cwd: dir,
  })
  const out = await proc.stdout.text()
  await Bun.write(helpPage, out)
}

async function writeReadmePage(dir: string, distDir: string) {
  const readmePath = path.join(dir, "README.md")
  const readmePage = path.join(distDir, "node", "@manbo-ai", "manbocode-dev", "README.md")
  await Bun.write(readmePage, await Bun.file(readmePath).arrayBuffer())
}

await build()
