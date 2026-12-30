import type { Copy } from './tools.ts'
export const mobileTools = [
 ['Flutter','flutter/flutter','Build cross-platform mobile interfaces.','构建跨平台移动界面。'],
 ['React Native','react/react-native','Develop native apps with React.','用 React 开发原生应用。'],
 ['Expo','expo/expo','Prototype React Native applications.','制作 React Native 应用原型。'],
 ['Capacitor','ionic-team/capacitor','Connect web apps to device APIs.','将网页应用连接到设备 API。'],
 ['.NET MAUI','dotnet/maui','Build cross-platform .NET applications.','构建移动端导航和控件。'],
 ['NativeScript','NativeScript/NativeScript','Access native APIs with JavaScript.','用 JavaScript 访问原生 API。'],
 ['Kotlin Multiplatform','JetBrains/kotlin','Share business logic across platforms.','跨平台共享业务逻辑。'],
 ['Tauri','tauri-apps/tauri','Package web interfaces as native apps.','将网页界面打包成原生应用。'],
 ['Electron','electron/electron','Ship desktop apps with web technologies.','用 Web 技术发布桌面应用。'],
 ['Wails','wailsapp/wails','Pair a Go backend with a desktop UI.','将 Go 后端与桌面界面结合。']
].map(([name,repo,en,zh])=>({
 name,repo,category:1,level:'Recommended',lesson:'architecture/solution-design',
 stage:['Cross-platform apps','跨平台应用'] satisfies Copy,description:[en,zh] satisfies Copy,
 guide:['Prototype one screen and test the target platform’s navigation and permissions.','制作单页原型并测试目标平台的导航和权限。'] satisfies Copy
}))