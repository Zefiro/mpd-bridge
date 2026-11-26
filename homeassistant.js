/* Sends commands to HomeAssistant
 */

const winston = require('winston')

module.exports = function(god, loggerName = 'hass') { 
	var self = {
        

    init: function() {
        this.logger = winston.loggers.get(loggerName)
    },
    
    action: async function(url, entityId) {
        this.logger.debug("Calling Home Assistant: domain=%s, entity_id='%s'", url, entityId)
        const body = JSON.stringify({
          entity_id: entityId
        })

        const fullUrl = "http://" + god.config.homeassistant.host + ":" + god.config.homeassistant.port + "/api/services/" + url;

        const res = await fetch(fullUrl, {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + god.config.homeassistant.token, 'Content-Type': 'application/json' },
          body,
        });

        if (!res.ok) {
          this.logger.error("Connection failed: %o", res.status)
          return
        }

        const json = await res.json();
        this.logger.debug("response: %o", json)
        return json.result;
    }
}
    self.init()
    return self
}
