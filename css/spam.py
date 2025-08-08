import pyautogui as spam
import time
limit=input("enter no of message")
msg=input("message you want to send")

i=0

time.sleep(2)

while i<int(limit):
    spam.typewrite(msg)
    spam.press('enter')
    i+=1
    
    
    