import Link from "next/link";
import { APP_NAME, CATEGORIES, ROUTES } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold">{APP_NAME}</h3>
            <p className="text-sm text-muted-foreground">
              Your trusted marketplace for pre-registered digital accounts.
              Fast, secure, and reliable.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Categories</h4>
            <ul className="space-y-2">
              {CATEGORIES.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`${ROUTES.CATALOG}/${category.slug}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Account</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href={ROUTES.LOGIN}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.REGISTER}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.ORDERS}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Sell With Us</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`${ROUTES.REGISTER}?role=seller`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Become a Seller
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.DASHBOARD}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Seller Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
