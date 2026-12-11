"""Send four ordinary ICMP requests to an authorized local IPv4 address."""
import argparse
import ipaddress
import platform
import shutil
import subprocess

LAB_NETWORKS = tuple(
    ipaddress.ip_network(network)
    for network in ("127.0.0.0/8", "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")
)


def lab_address(value):
    try:
        address = ipaddress.IPv4Address(value)
    except ipaddress.AddressValueError as error:
        raise argparse.ArgumentTypeError("Enter an IPv4 address.") from error
    if not any(address in network for network in LAB_NETWORKS):
        raise argparse.ArgumentTypeError("Use loopback or an authorized private LAB IPv4 address.")
    return str(address)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("target", nargs="?", default="127.0.0.1", type=lab_address)
    args = parser.parse_args()
    system = platform.system()
    if system not in ("Windows", "Linux", "Darwin") or not shutil.which("ping"):
        print("Ping is unavailable on this system.")
        return 1
    count_option = "-n" if system == "Windows" else "-c"
    try:
        result = subprocess.run(["ping", count_option, "4", args.target], timeout=20, check=False)
        if result.returncode:
            print("Ping did not complete successfully. Check addressing and ICMP rules.")
        return result.returncode
    except (OSError, subprocess.TimeoutExpired) as error:
        print("Ping unavailable or timed out:", error)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
