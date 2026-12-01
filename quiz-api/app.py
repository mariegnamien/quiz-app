from flask_cors import CORS
from flask import Flask, request
import hashlib
from jwt_utils import build_token, decode_token

app = Flask(__name__)
CORS(app)

@app.route('/')
def hello_world():
	x = 'world'
	return f"Hello, {x}"

@app.route('/quiz-info', methods=['GET'])
def getQuizInfo():
      return {"size":0, "scores": []}, 200

@app.route('/login', methods=['POST'])
def postLogin():
      payload = request.get_json()
      tried_password = payload['password'].encode('UTF-8')
      hashed = hashlib.md5(tried_password).digest()
      if hashed == b'\xc9n\xf0\xc7\xa8\xd5\xe9%#\xe5\x1f\xe2q\xa5D\xa2':
            return {"token":build_token()}
      else:
            return 'Unauthorized', 401


      
      
      
      
if __name__ == "__main__":
    app.run()