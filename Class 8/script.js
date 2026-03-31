const pluginCatalog = Object.freeze({
    figma: {
        name: "Figma",
        description: "Imports design metadata from Figma files.",
        status: "available"
    }
});

const pluginState = {
    enabledPlugins: new Set()
};

function parseSlashCommand(input) {
    const normalizedInput = String(input || "").trim();
    const commandMatch = normalizedInput.match(/^\/plugin-add\s+([a-z0-9-]+)$/i);

    if (!commandMatch) {
        return {
            ok: false,
            message: "Unsupported command. Try: /plugin-add figma"
        };
    }

    return {
        ok: true,
        command: "plugin-add",
        pluginKey: commandMatch[1].toLowerCase()
    };
}

function addPlugin(pluginKey) {
    const plugin = pluginCatalog[pluginKey];
    if (!plugin) {
        return `Plugin "${pluginKey}" is not available.`;
    }

    if (pluginState.enabledPlugins.has(pluginKey)) {
        return `${plugin.name} plugin is already enabled.`;
    }

    pluginState.enabledPlugins.add(pluginKey);
    return `${plugin.name} plugin added successfully.`;
}

function renderPlugins() {
    const pluginList = document.getElementById("enabled-plugins");
    pluginList.innerHTML = "";

    pluginState.enabledPlugins.forEach((pluginKey) => {
        const plugin = pluginCatalog[pluginKey];
        const item = document.createElement("li");
        item.textContent = `${plugin.name}: ${plugin.description}`;
        pluginList.appendChild(item);
    });
}

function executeCommand(commandText) {
    const parseResult = parseSlashCommand(commandText);
    const resultNode = document.getElementById("command-result");

    if (!parseResult.ok) {
        resultNode.textContent = parseResult.message;
        return;
    }

    resultNode.textContent = addPlugin(parseResult.pluginKey);
    renderPlugins();
}

document.addEventListener("DOMContentLoaded", () => {
    const commandInput = document.getElementById("command-input");
    const runCommandButton = document.getElementById("run-command");

    runCommandButton.addEventListener("click", () => {
        executeCommand(commandInput.value);
    });

    commandInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            executeCommand(commandInput.value);
        }
    });

    executeCommand("/plugin-add figma");
});