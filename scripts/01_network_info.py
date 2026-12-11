"""Display local network configuration without changing it."""
import platform
import shutil
import subprocess


def main():
    commands = {
        "Windows": [["ipconfig", "/all"]],
        "Linux": [["ip", "-br", "address"], ["ip", "route"]],
        "Darwin": [["ifconfig"], ["netstat", "-rn"]],
    }.get(platform.system())
    if not commands:
        print("Unsupported operating system.")
        return 1
    status = 0
    for command in commands:
        if not shutil.which(command[0]):
            print("Command not found:", command[0])
            status = 1
            continue
        try:
            result = subprocess.run(command, timeout=15, check=False)
            if result.returncode:
                status = 1
        except (OSError, subprocess.TimeoutExpired) as error:
            print("Network information unavailable:", error)
            status = 1
    return status


if __name__ == "__main__":
    raise SystemExit(main())
