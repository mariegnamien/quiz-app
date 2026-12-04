from flask_cors import CORS
from flask import Flask, request, jsonify
import hashlib
import sqlite3
from jwt_utils import build_token, decode_token
from question import Question

app = Flask(__name__)
CORS(app)

DB_NAME = "quiz.db"
connection = sqlite3.connect(DB_NAME, check_same_thread=False)
cursor = connection.cursor()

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

@app.route('/questions', methods=['POST'])
def postQuestion():            
      return Question.addQuestion(request,connection,cursor)

@app.route('/questions/all', methods=['DELETE'])
def deleteQuestions():
      return Question.deleteAllQuestions(request, connection, cursor)

@app.route('/questions?position={position}', methods=['GET'])
def getQuestionById():
      


if __name__ == "__main__":
    app.run(debug=True)