export type Camera = {
  url: string
  name: string
  altName?: string
  altUrl?: string
}

export const railwayCameras: Camera[] = [
  { url: "http://172.28.43.108", name: "Balança 01" },
  { url: "http://172.28.43.220", name: "Balança 02" },
  { url: "http://172.28.43.209", name: "Balança 90" },
  { url: "http://172.28.43.146", name: "Balança 100" },
  { url: "http://172.28.43.227", name: "Balança 05" },
  { url: "http://172.28.43.179", name: "Balança Dinâmica" },
]

export const highwayCameras: Camera[] = [
  { url: "http://172.28.43.230", name: "Balança 03", altName: "Lado Terra", altUrl: "http://172.28.43.18" },
  { url: "http://172.28.43.27", name: "Balança 06", altName: "Lado Terra", altUrl: "http://172.28.43.43" },
  { url: "http://172.28.43.232", name: "Balança 07", altName: "Lado Mar", altUrl: "http://172.28.43.233" },
  { url: "http://172.28.43.35", name: "B30C", altName: "Lado Terra", altUrl: "http://172.28.43.176" },
  { url: "http://172.28.43.124", name: "B40D", altName: "Lado Mar", altUrl: "http://172.28.43.101" },
]
