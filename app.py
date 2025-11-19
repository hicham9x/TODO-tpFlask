from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

tasks = [
    {"id": 1, "title": "Acheter du pain", "done": False},
    {"id": 2, "title": "Réviser Flask", "done": True},
]

@app.route('/')
def index():
    return render_template('index.html', tasks=tasks)

@app.route('/add', methods=['POST'])
def add():
    title = request.form.get('title', '').strip()
    
    if title:
        new_id = max([task['id'] for task in tasks], default=0) + 1
        new_task = {"id": new_id, "title": title, "done": False}
        tasks.append(new_task)
    
    return redirect(url_for('index'))

@app.route('/done/<int:task_id>')
def done(task_id):
    for task in tasks:
        if task['id'] == task_id:
            task['done'] = True
            break
    return redirect(url_for('index'))

@app.route('/delete/<int:task_id>')
def delete(task_id):
    global tasks
    tasks = [task for task in tasks if task['id'] != task_id]
    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True)
