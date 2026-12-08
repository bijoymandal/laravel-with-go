package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"

	"app/database/factories"
	"app/tests"
)

func TestAuthPagesRender(t *testing.T) {
	client := tests.New(t)

	client.Get("/login").AssertOK().AssertInertia("Auth/Login")
	client.Get("/register").AssertOK().AssertInertia("Auth/Register")
}

func TestDashboardRequiresAuthentication(t *testing.T) {
	client := tests.New(t)

	client.Get("/dashboard").AssertRedirect("/login")
}

func TestUserCanRegisterAndAccessDashboard(t *testing.T) {
	client := tests.New(t)

	client.Post("/register", url.Values{
		"name":                  {"Jane Doe"},
		"email":                 {"Jane@Example.com"},
		"password":              {"password123"},
		"password_confirmation": {"password123"},
	}).AssertRedirect("/dashboard").AssertAuthenticated()

	client.AssertDatabaseHas("users", db.Values{
		"name":  "Jane Doe",
		"email": "jane@example.com",
	})

	client.Get("/dashboard").AssertOK().AssertInertia("Dashboard")
}

func TestUserCanLoginAndLogout(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"password"},
		"remember": {"true"},
	}).AssertRedirect("/dashboard").
		AssertAuthenticatedAs(&user).
		AssertCookiePresent("remember_web")

	client.Get("/dashboard").AssertOK().AssertInertia("Dashboard")

	client.Post("/logout", url.Values{}).
		AssertRedirect("/").
		AssertGuest()

	client.Get("/dashboard").AssertRedirect("/login")
}

func TestLoginRejectsInvalidCredentials(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.Post("/login", url.Values{
		"email":    {user.Email},
		"password": {"wrong-password"},
	}).AssertInvalid("email").AssertGuest()
}
