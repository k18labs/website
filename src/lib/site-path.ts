const base = import.meta.env.BASE_URL;

export function sitePath(path: string): string {
  if (path.startsWith('#') || path.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(path)) {
    return path;
  }

  const relativePath = path.replace(/^\/+/, '');
  return `${base}${relativePath}`;
}

export function routePath(pathname: string): string {
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  return prefix && pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : pathname;
}
