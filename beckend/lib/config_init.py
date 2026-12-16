import json

from lib.logse import *


try:
    with open("config.json", 'r') as f:
        configuration = json.load(f)
except Exception as e:
    print("config error: {e}\nrun generation_config_file.py to generation config file\nЭТО ПЕРЕЗАПИШЕТ SECRET_KEY И СДЕЛАЕТ ВСЕ ТОКЕНЫ НЕ ДЕЙСТВИТЕЛЬНЫМИ!!")
    exit(1)

logger = logse(path_save_log=configuration["log_path"])
SECRET_KEY = configuration["SECRET_KEY"]
MEDIA_PATH = configuration["media_path"]