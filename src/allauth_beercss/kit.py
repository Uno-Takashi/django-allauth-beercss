"""What is particular to Beer CSS."""

from collections.abc import Callable
from typing import Any

# Option: its default and the values that it can have
OPTIONS: dict[str, tuple[Any, tuple[str, ...]]] = {}

# The class of a form field, by `kind` in the template tags
WIDGETS = {
    "text": "active",
    "select": "active",
    "textarea": "active",
    "file": "active",
}


def stylesheet(option: Callable[[str], Any]) -> str:
    return "allauth_beercss/css/beercss.css"
