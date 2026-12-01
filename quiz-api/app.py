from flask_cors import CORS
from flask import Flask, request, jsonify
import hashlib
import sqlite3
from jwt_utils import build_token, decode_token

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
      auth = request.headers.get('Authorization', '')
      token = auth.replace('Bearer ', '')
      print(token)
      try:
            decode_token(token)
      except Exception:
            return 'Unauthorized',401
      
      result = request.get_json()
      position = result.get("position")
      titre = result.get("title")
      texte = result.get("text")
      image = result.get("image")

      possibleAnswers = result.get('possibleAnswers',[])
      try:
            cursor.execute("INSERT INTO Question (position, title, text, image) VALUES (?, ?, ?, ?)", (position,titre,texte,image))

            question_id = cursor.lastrowid
            for answer in possibleAnswers:
                  cursor.execute("INSERT INTO Answer (text, isCorrect, question_id) VALUES (?,?,?)", (answer.get('text'), answer.get('isCorrect'), question_id))

            connection.commit()
      except sqlite3.Error as e:
            connection.rollback()
            return jsonify({"error": str(e)}), 200
      
      return jsonify({"id": question_id}), 201

if __name__ == "__main__":
    app.run(debug=True)