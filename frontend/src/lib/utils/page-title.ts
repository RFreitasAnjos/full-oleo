function buildPageTitle(title: string): string {
   const appName = 'Fulloleo'
   return title ? `${appName} | ${title}` : appName
}

export default buildPageTitle