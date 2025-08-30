export default function SiteFooter() {
  return (
    <footer className="border-t bg-background/80">
      <div className="container mx-auto grid gap-6 py-10 md:grid-cols-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md brand-gradient" />
            <span className="font-semibold">ManasCare</span>
          </div>
          <p className="text-sm text-muted-foreground">
            A digital mental health and psychological support platform designed for Indian higher education institutions.
          </p>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-semibold">Contact</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>Email: support@manascare.in</li>
            <li>For partnerships: partner@manascare.in</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-semibold">Legal</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>Privacy & confidentiality by design</li>
            <li>Compliant with Indian IT Rules and data norms</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} ManasCare. All rights reserved.</div>
    </footer>
  );
}
