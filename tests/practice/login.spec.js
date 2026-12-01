import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  // Arrange — подготовка
  const main = new MainPage(page);
  const popup = new LoginPopupPage(page);
  await main.open();
  await main.openLogin();

  // Act — действие
  await popup.submit();

  // Assert — проверка результата
  await expect(popup.emailError).toHaveText('Email обязателен');
  await expect(popup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API позволяет открыть профиль своего аккаунта', async ({ authedPage }) => {
  // Arrange — фикстура уже подготовила авторизованную страницу
  const main = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const { email } = loadCredentials();

  // Act — действие
  await main.openProfile();

  // Assert — проверка результата
  await expect(authedPage).toHaveURL(/\/my\/profile\/?$/);
  await expect(profile.email).toHaveText(email);
});
