package com.smartcontact.tests;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.AfterClass;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.Test;

import java.time.Duration;

public class ContactManagementTest {

    private WebDriver driver;
    private WebDriverWait wait;
    private String baseUrl;

    @BeforeClass
    public void setUp() {
        baseUrl = System.getProperty("app.url", "http://localhost:3000");
        WebDriverManager.chromedriver().setup();

        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");
        options.addArguments("--window-size=1920,1080");

        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test(priority = 1)
    public void testDashboardLoads() {
        driver.get(baseUrl);
        WebElement heading = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.xpath("//h1[text()='Dashboard']"))
        );
        Assert.assertTrue(heading.isDisplayed(), "Dashboard heading should be visible");
    }

    @Test(priority = 2)
    public void testFormValidation() {
        driver.findElement(By.cssSelector("[data-testid='nav-contacts']")).click();
        wait.until(ExpectedConditions.elementToBeClickable(By.cssSelector("[data-testid='add-contact-btn']"))).click();

        driver.findElement(By.cssSelector("[data-testid='save-contact-btn']")).click();
        WebElement error = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.cssSelector("[data-testid='form-error']"))
        );
        Assert.assertTrue(error.getText().contains("Full name is required"), "Validation error should appear");

        driver.findElement(By.cssSelector("button[aria-label='Close modal']")).click();
    }

    @Test(priority = 3)
    public void testAddContact() {
        wait.until(ExpectedConditions.elementToBeClickable(By.cssSelector("[data-testid='add-contact-btn']"))).click();

        driver.findElement(By.name("fullName")).sendKeys("Selenium Test User");
        driver.findElement(By.name("phone")).sendKeys("+91 9998887776");
        driver.findElement(By.name("email")).sendKeys("selenium@example.com");
        driver.findElement(By.name("company")).sendKeys("QA Labs");
        driver.findElement(By.cssSelector("[data-testid='save-contact-btn']")).click();

        WebElement row = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.xpath("//td[contains(., 'Selenium Test User')]"))
        );
        Assert.assertTrue(row.isDisplayed(), "Newly added contact should appear in table");
    }

    @Test(priority = 4)
    public void testSearchContact() {
        WebElement searchInput = driver.findElement(By.cssSelector("[data-testid='search-input']"));
        searchInput.clear();
        searchInput.sendKeys("Selenium Test User");

        WebElement row = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.xpath("//td[contains(., 'Selenium Test User')]"))
        );
        Assert.assertTrue(row.isDisplayed(), "Search should display matching contact");
    }

    @Test(priority = 5)
    public void testEditContact() {
        WebElement editBtn = wait.until(
                ExpectedConditions.elementToBeClickable(By.cssSelector("[data-testid^='edit-contact-']"))
        );
        editBtn.click();

        WebElement nameInput = wait.until(ExpectedConditions.visibilityOfElementLocated(By.name("fullName")));
        nameInput.clear();
        nameInput.sendKeys("Selenium Updated User");
        driver.findElement(By.cssSelector("[data-testid='save-contact-btn']")).click();

        WebElement searchInput = driver.findElement(By.cssSelector("[data-testid='search-input']"));
        searchInput.clear();
        searchInput.sendKeys("Selenium Updated User");

        WebElement updatedRow = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.xpath("//td[contains(., 'Selenium Updated User')]"))
        );
        Assert.assertTrue(updatedRow.isDisplayed(), "Updated contact name should appear");
    }

    @Test(priority = 6)
    public void testDeleteContact() {
        WebElement deleteBtn = wait.until(
                ExpectedConditions.elementToBeClickable(By.cssSelector("[data-testid^='delete-contact-']"))
        );
        deleteBtn.click();

        wait.until(ExpectedConditions.invisibilityOfElementLocated(
                By.xpath("//td[contains(., 'Selenium Updated User')]"))
        );
    }

    @AfterClass
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
