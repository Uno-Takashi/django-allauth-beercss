from django.apps import AppConfig


class AllauthBeerCSSConfig(AppConfig):
    name = "allauth_beercss"
    verbose_name = "allauth in Beer CSS"

    def ready(self) -> None:
        from . import checks  # noqa: F401
