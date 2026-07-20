export type EndpointParam = {
  name: string;
  in: 'path' | 'body' | 'query';
  type: string;
  required: boolean;
};

export type Endpoint = {
  method: 'GET' | 'POST' | 'DELETE' | 'PUT' | 'PATCH';
  path: string;
  description: string;
  params: EndpointParam[];
  response: string;
};

export function EndpointCard({ endpoint }: { endpoint: Endpoint }) {
  return (
    <article className={`endpoint endpoint-${endpoint.method.toLowerCase()}`}>
      <header className="endpoint-header">
        <span className="method">{endpoint.method}</span>
        <code className="path">{endpoint.path}</code>
      </header>

      <p className="endpoint-desc">{endpoint.description}</p>

      {endpoint.params.length > 0 && (
        <div className="endpoint-block">
          <h4>Parámetros</h4>
          <table className="params">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>En</th>
                <th>Tipo</th>
                <th>Requerido</th>
              </tr>
            </thead>
            <tbody>
              {endpoint.params.map((p) => (
                <tr key={p.name}>
                  <td data-label="Nombre"><code>{p.name}</code></td>
                  <td data-label="En">{p.in}</td>
                  <td data-label="Tipo"><code>{p.type}</code></td>
                  <td data-label="Requerido">{p.required ? 'Sí' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="endpoint-block">
        <h4>Respuesta ejemplo</h4>
        <pre className="response"><code>{endpoint.response}</code></pre>
      </div>
    </article>
  );
}
