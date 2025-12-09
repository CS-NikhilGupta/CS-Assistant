from playwright.sync_api import sync_playwright

def verify_erp_frontend():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to Login
        print("Navigating to Login...")
        page.goto("http://localhost:5173/login")

        # Login
        print("Logging in...")
        # Use more robust selectors for Material UI
        page.get_by_label("Username").fill("admin")
        page.get_by_label("Password").fill("adminpassword")
        page.get_by_role("button", name="Sign In").click()

        # Wait for Dashboard
        print("Waiting for Dashboard...")
        page.wait_for_selector('text="Dashboard"')
        page.screenshot(path="verification/dashboard.png")
        print("Dashboard screenshot taken.")

        # Navigate to Inventory
        print("Navigating to Inventory...")
        page.get_by_role("link", name="Inventory").click()
        page.wait_for_selector('text="Inventory Management"')
        page.wait_for_selector('text="Laptop Pro"') # Should be in list
        page.screenshot(path="verification/inventory.png")
        print("Inventory screenshot taken.")

        # Navigate to Sales
        print("Navigating to Sales...")
        page.get_by_role("link", name="Sales (POS)").click()
        page.wait_for_selector('text="Sales (POS)"')
        page.get_by_role("button", name="New Sale").click()
        page.wait_for_selector('text="New Sale"') # Modal Title
        page.screenshot(path="verification/new_sale_modal.png")
        print("New Sale Modal screenshot taken.")

        browser.close()

if __name__ == "__main__":
    try:
        verify_erp_frontend()
        print("Verification script finished successfully.")
    except Exception as e:
        print(f"Verification script failed: {e}")
